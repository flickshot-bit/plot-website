export const SELECT_PROJECT_EVENT = 'upvan:select-project'

/** Lets any "Explore Project" CTA pre-select that project in the enquiry form. */
export function selectProject(projectId: string) {
  window.dispatchEvent(new CustomEvent<string>(SELECT_PROJECT_EVENT, { detail: projectId }))
}
