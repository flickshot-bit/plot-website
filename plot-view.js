function setupMap(frame) {
  const view = frame.querySelector('.plot-view')
  const img = view.querySelector('img')
  img.onload = () => frame.style.setProperty("--map-ratio",img.naturalWidth/img.naturalHeight)
  img.src = img.dataset.src
  let scale = 1
  function zoom(next, cx, cy) {
    const box = view.getBoundingClientRect()
    const x = cx == null ? box.width/2 : cx-box.left
    const y = cy == null ? box.height/2 : cy-box.top
    next = Math.max(1, Math.min(12, next))
    const ratio = next/scale
    img.style.width = next*100+'%'
    view.scrollTo((view.scrollLeft+x)*ratio-x, (view.scrollTop+y)*ratio-y)
    scale = next
    view.classList.toggle('zoomed', scale>1)
  }
  const full = frame.querySelector('[data-act="full"]')
  function toggleFull() {
    const open = frame.classList.toggle('plot-expanded')
    document.documentElement.classList.toggle('plot-open',open)
    full.textContent = open ? 'Exit fullscreen' : 'Fullscreen'
    zoom(1)
    full.focus()
  }
  frame.querySelector('.plot-tools').onclick = e => {
    const action = e.target.dataset.act
    if(action === 'full') toggleFull()
    else if(action) zoom(action==='reset'?1:scale*Number(action))
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && frame.classList.contains('plot-expanded')) toggleFull()
  })
  view.onwheel = e => {
    if(scale===1 && !e.ctrlKey && !frame.classList.contains('plot-expanded')) return
    e.preventDefault()
    zoom(scale*Math.exp(-e.deltaY*.002),e.clientX,e.clientY)
  }
  view.ondblclick = e => zoom(scale>1?1:2,e.clientX,e.clientY)
  const points = new Map()
  const distance = () => {
    const [a,b] = points.values()
    return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
  }
  view.onpointerdown = e => {
    view.setPointerCapture(e.pointerId)
    points.set(e.pointerId,e)
  }
  view.onlostpointercapture = e => points.delete(e.pointerId)
  view.onpointermove = e => {
    const prev = points.get(e.pointerId)
    if(!prev) return
    const before = points.size===2 && distance()
    points.set(e.pointerId,e)
    if(before){
      const [a,b] = points.values()
      zoom(scale*distance()/before,(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2)
    } else view.scrollBy(prev.clientX-e.clientX,prev.clientY-e.clientY)
  }
}
const observer = new IntersectionObserver(entries=>{
  for(const entry of entries) if(entry.isIntersecting){
    observer.unobserve(entry.target)
    setupMap(entry.target)
  }
})
document.querySelectorAll('.project-map-frame').forEach(frame=>observer.observe(frame))
