import { TECHS } from "../const/techs"
import { AGENTIC_CASE_STUDIES } from "../contents/agenticEngineering"
import { EXPERIENCE } from "../contents/experience"
import { LAB_PROJECTS } from "../contents/labProjects"
import { PORTFOLIO } from "../contents/portfolio"
import { PROFILE, experienceSummary, profileDescription } from "../contents/profile"
import { TECH_STACK } from "../contents/techStack"

const techNames = (keys: (keyof typeof TECHS)[]) => keys.map(key => TECHS[key].name)
const technologies = techNames(TECH_STACK.map(item => item.name))
const absolute = (path: string) => new URL(path, PROFILE.site).href

export const publicProfileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": absolute("/#profile-page"),
  url: absolute("/"),
  name: `About ${PROFILE.name}`,
  mainEntity: {
    "@type": "Person",
    "@id": absolute("/#cortesa"),
    name: PROFILE.name,
    jobTitle: PROFILE.role,
    description: profileDescription,
    url: absolute("/"),
    image: absolute(PROFILE.image),
    sameAs: Object.values(PROFILE.links),
    knowsAbout: technologies,
  },
}

export function renderLlmsText() {
  return [
    `# ${PROFILE.name}`,
    "",
    `> ${profileDescription}`,
    "",
    "This is the public professional portfolio of Cortesa. The profile, work history and projects are maintained from the same content as the website.",
    "",
    "## Professional profile",
    "",
    `- [Professional profile in Markdown](${absolute("/profile.md")}): Experience, technologies, projects and public professional links.`,
    `- [Portfolio website](${absolute("/")}): Human-readable source of the profile.`,
    `- [Work experience](${absolute("/#experience")}): Roles, responsibilities and technologies.`,
    "",
    "## Agentic engineering",
    "",
    ...AGENTIC_CASE_STUDIES.flatMap(page => [
      `- [${page.caseStudy.project} case study](${absolute(page.path)}): ${page.description}`,
      `- [${page.caseStudy.project} case study in Markdown](${absolute(page.markdownPath)}): Human decisions, delegated work and verified outcomes.`,
    ]),
    "",
    "## Projects",
    "",
    ...PORTFOLIO.filter(project => project.url).map(project => `- [${project.name}](${project.url}): ${project.description}`),
    `- [Portfolio projects](${absolute("/#portfolio")}): All featured projects, including archived work.`,
    "",
    "## Professional links",
    "",
    `- [GitHub](${PROFILE.links.github})`,
    `- [LinkedIn](${PROFILE.links.linkedin})`,
    "",
  ].join("\n")
}

export function renderProfileMarkdown() {
  const lines = [
    `# ${PROFILE.name} — ${PROFILE.role}`,
    "",
    experienceSummary,
    PROFILE.agenticWork,
    PROFILE.focus,
    PROFILE.collaboration,
    "",
    `Source: [Official portfolio](${absolute("/")})`,
    "",
    "## Technical stack",
    "",
    technologies.join(", "),
    "",
    "## Work experience",
    "",
  ]

  for (const role of EXPERIENCE) {
    lines.push(`### ${role.title}`, "", role.date, "", role.description, "")
    if (role.bullets) lines.push(...role.bullets.map(bullet => `- ${bullet}`), "")
    if (role.link) lines.push(`- [${role.linkLabel ?? "Company"}](${role.link})`, "")
  }

  lines.push("## Agentic engineering", "")
  for (const page of AGENTIC_CASE_STUDIES) {
    lines.push(`- [${page.caseStudy.project} case study](${absolute(page.path)}): ${page.description}`, `- [${page.caseStudy.project} case study in Markdown](${absolute(page.markdownPath)})`, "")
  }
  lines.push("## Featured projects", "")
  for (const project of PORTFOLIO) {
    lines.push(`### ${project.name}`, "", `Context: ${project.companyName}`, "", project.description, "")
    lines.push(`- Technologies: ${techNames(project.techs).join(", ")}`)
    if (project.status) lines.push(`- Status: ${project.status}`)
    if (project.development) lines.push(`- Development: ${project.development.credit}. ${project.development.milestone} (elapsed time, not logged working hours).`)
    if (project.url) lines.push(`- [Live project](${project.url})`)
    lines.push("")
  }

  lines.push("## Lab projects", "")
  for (const project of LAB_PROJECTS) {
    lines.push(`### ${project.name}`, "", project.description, "", `- Technologies: ${techNames(project.techs).join(", ")}`, `- [Live project](${project.url})`, "")
  }

  lines.push("## Professional links", "", `- [GitHub](${PROFILE.links.github})`, `- [LinkedIn](${PROFILE.links.linkedin})`, "")

  return lines.join("\n")
}
