export const PROFILE = {
  name: "Cortesa",
  role: "Frontend Developer",
  site: "https://about.cortesa.net",
  experienceStartYear: 2017,
  agenticWork: "Over the past year, I've built AI agent workflows to automate development tasks.",
  focus: "I focus on building maintainable apps and modernizing legacy code.",
  collaboration: "Driven by problem-solving and team collaboration, I bring proactive ideas that improve both the codebase and the user experience.",
  image: "/images/cortesa_avatar_cropped.png",
  links: {
    github: "https://github.com/cortesa",
    linkedin: "https://linkedin.com/in/cortesa74",
  },
} as const

export const experienceSummary = `I've been building websites and apps since ${PROFILE.experienceStartYear}.`
export const profileTitle = `${PROFILE.name} | ${PROFILE.role} · React, TypeScript & AI Agents`
export const profileDescription = `${PROFILE.role} building websites and apps since ${PROFILE.experienceStartYear}, specializing in React, TypeScript, maintainable applications, legacy modernization and AI agent workflows.`
