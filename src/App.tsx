import { useCallback, useEffect } from 'react'
import { FeatherSprite } from './components/art/Feather'
import { Preloader } from './components/sections/Preloader'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Philosophy } from './components/sections/Philosophy'
import { NatureHeritage } from './components/sections/NatureHeritage'
import { Projects } from './components/sections/Projects'
import { Locations } from './components/sections/Locations'
import { Belonging } from './components/sections/Belonging'
import { Contact } from './components/sections/Contact'
import { ProjectPage } from './components/sections/ProjectPage'
import { useProjectRoute } from './lib/projectRoute'
import { ScrollTrigger } from './lib/gsap'
import { announceIntroReady } from './lib/intro'

export default function App() {
  const openProject = useProjectRoute()
  const onReveal = useCallback(() => {
    announceIntroReady()
    // The preloader releases the scroll lock; re-measure every pin and scrub.
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  useEffect(() => {
    // Web fonts change line breaks and heights, which moves every trigger position.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      {/* One shared feather symbol for the intro and the hero. */}
      <FeatherSprite />
      <Preloader onReveal={onReveal} />
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <NatureHeritage />
        <Projects />
        <Locations />
        <Belonging />
        <Contact />
      </main>
      <Footer />
      {openProject && <ProjectPage project={openProject} />}
    </>
  )
}
