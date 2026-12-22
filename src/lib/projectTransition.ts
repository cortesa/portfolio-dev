/** A stable, unique CSS identifier for the cover shared by a card and its case study. */
export function coverTransitionName(projectName: string) {
  return `${projectName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-cover`
}
