import { useEffect, useState } from 'react'
import { projects, type Project } from '../data/projects'

const PREFIX = '#/'

export const projectHref = (id: string) => `${PREFIX}${id}`

/** Only projects with a details page are routable. */
function fromHash(): Project | undefined {
  const { hash } = window.location
  if (!hash.startsWith(PREFIX)) return undefined
  return projects.find((p) => p.id === hash.slice(PREFIX.length) && p.details)
}

/** The project whose page is open (`#/rung-1`), or undefined while browsing the main site. */
export function useProjectRoute() {
  const [project, setProject] = useState(fromHash)
  useEffect(() => {
    const sync = () => setProject(fromHash())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  return project
}

export function closeProjectPage() {
  window.location.hash = '#projects'
}
