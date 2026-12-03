import { useEffect, useRef } from 'react'
import {
  ACESFilmicToneMapping,
  AmbientLight,
  AnimationMixer,
  Clock,
  DirectionalLight,
  Mesh,
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
  type Material,
  type Object3D,
  type Texture,
} from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

interface PeacockStageProps {
  url: string
  /** The model is loaded and the first frame has rendered. */
  onReady: () => void
  /** Anything went wrong (load, GPU, context loss). The parent drops this layer; the CSS intro carries on. */
  onError: (reason: unknown) => void
}

/** Free every GPU resource an object tree owns. */
function disposeTree(root: Object3D) {
  root.traverse((obj) => {
    const mesh = obj as Mesh
    mesh.geometry?.dispose()
    const mats = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : []
    for (const m of mats as Material[]) {
      for (const v of Object.values(m)) if (v && (v as Texture).isTexture) (v as Texture).dispose()
      m.dispose()
    }
  })
}

/** Dev helper for the model tests: clip names/durations, triangles, bones, textures. */
function inspect(gltf: { animations: { name: string; duration: number }[]; scene: Object3D }) {
  let tris = 0
  let bones = 0
  const textures = new Set<Texture>()
  gltf.scene.traverse((o) => {
    const m = o as Mesh & { isSkinnedMesh?: boolean; skeleton?: { bones: unknown[] } }
    if (m.geometry) tris += (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3
    if (m.isSkinnedMesh && m.skeleton) bones = Math.max(bones, m.skeleton.bones.length)
    const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : []
    for (const mat of mats) for (const v of Object.values(mat)) if (v && (v as Texture).isTexture) textures.add(v as Texture)
  })
  console.info('[peacock] clips', gltf.animations.map((a) => `${a.name} (${a.duration.toFixed(2)}s)`))
  console.info('[peacock] triangles', Math.round(tris), '| bones', bones, '| textures', [...textures].map((t) => { const i = t.image as { width?: number; height?: number } | undefined; return `${i?.width}x${i?.height}` }))
}

/**
 * Isolated Three.js layer for the peacock intro. Scaffold only: it loads one GLB, lights it, plays Idle,
 * and tears everything down on unmount. Placement, the two-bird walk-in and timeline sync are NOT here yet.
 * Lazy-loaded from Preloader, so three.js never enters the main bundle.
 */
export default function PeacockStage({ url, onReady, onError }: PeacockStageProps) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let cancelled = false
    let raf = 0
    let mixer: AnimationMixer | null = null
    let scene: Scene | null = null
    let renderer: WebGLRenderer | null = null
    const fail = (e: unknown) => { if (!cancelled) onError(e) }

    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch (e) {
      fail(e)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.outputColorSpace = SRGBColorSpace
    renderer.toneMapping = ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.domElement.className = 'h-full w-full'
    el.appendChild(renderer.domElement)

    scene = new Scene()
    const camera = new PerspectiveCamera(32, 1, 0.1, 100)
    camera.position.set(0, 1.4, 7)
    // Forest-green ambient + antique-gold key, matching the intro palette.
    scene.add(new AmbientLight(0x2f6b4f, 1.2))
    const key = new DirectionalLight(0xf2d28a, 2.4)
    key.position.set(3, 4, 5)
    scene.add(key)

    const resize = () => {
      const w = el.clientWidth || 1
      const h = el.clientHeight || 1
      renderer!.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    const onLost = (e: Event) => { e.preventDefault(); fail(new Error('WebGL context lost')) }
    renderer.domElement.addEventListener('webglcontextlost', onLost)

    const loader = new GLTFLoader()
    loader.setMeshoptDecoder(MeshoptDecoder)
    loader.load(
      url,
      (gltf) => {
        if (cancelled || !scene || !renderer) { disposeTree(gltf.scene); return }
        if (import.meta.env.DEV) inspect(gltf)
        scene.add(gltf.scene)
        mixer = new AnimationMixer(gltf.scene)
        const idle = gltf.animations.find((a) => /idle/i.test(a.name)) ?? gltf.animations[0]
        if (idle) mixer.clipAction(idle).play()

        const clock = new Clock()
        const frame = () => {
          raf = requestAnimationFrame(frame)
          mixer?.update(Math.min(clock.getDelta(), 0.05))
          renderer!.render(scene!, camera)
        }
        frame()
        onReady()
      },
      undefined,
      fail,
    )

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      mixer?.stopAllAction()
      if (mixer && scene) mixer.uncacheRoot(scene)
      if (scene) disposeTree(scene)
      if (renderer) {
        renderer.domElement.removeEventListener('webglcontextlost', onLost)
        renderer.dispose()
        renderer.forceContextLoss()
        renderer.domElement.remove()
      }
    }
  }, [url, onReady, onError])

  return <div ref={host} className="peacock-stage pointer-events-none absolute inset-0" />
}
