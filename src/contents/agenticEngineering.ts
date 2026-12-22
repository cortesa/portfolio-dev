import { PORTFOLIO } from "./portfolio"
import { PROFILE } from "./profile"

const game = PORTFOLIO.find(project => project.name === "Last Bastion")
if (!game?.url || !game.development || !game.caseStudyPath) throw new Error("Missing Last Bastion portfolio entry")

export const AGENTIC_ENGINEERING = {
  path: game.caseStudyPath,
  markdownPath: "/agentic-engineering.md",
  title: "Agentic Engineering",
  description: "How I direct AI coding agents, review their output, and ship maintainable software. A practical case study from Last Bastion.",
  introduction: "I use AI coding agents as part of my engineering workflow, not as a substitute for engineering judgement. I define what to build, make product and architectural decisions, and validate the changes before release.",
  caseStudy: {
    title: "Building Last Bastion with an AI coding agent",
    project: game.name,
    image: game.image,
    url: game.url,
    credit: game.development.credit,
    milestone: game.development.milestone,
    summary: game.description,
    metrics: [
      { value: "~12h", label: "Concept to first public web release", detail: "Elapsed time, not logged working hours or a speedup benchmark." },
      { value: "125/125", label: "Automated tests passing", detail: "Verified on the project checkout on 22 December 2026." },
      { value: "2", label: "Separate code migrations", detail: "TypeScript and CSS Modules tracked in separate commits." },
    ],
    workflow: [
      { title: "Define and iterate", human: "I specified the gameplay, controls, progression, visual language and responsive behaviour, then refined them through hands-on play.", agent: "Codex translated those requirements into implementation changes and prototypes for review." },
      { title: "Establish architecture", human: "I chose TypeScript, CSS Modules, modular enemy behaviour and reusable game logic; I requested separate migration commits.", agent: "Codex refactored the engine, extracted shared behaviour and migrated the UI and codebase." },
      { title: "Verify and release", human: "I tested game behaviour and the physical mobile experience, identified regressions and decided when a change was ready.", agent: "Codex ran automated tests and production builds, checked responsive browser layouts and prepared changes for GitHub and Netlify deployment." },
    ],
    example: {
      title: "A mobile regression, from report to fix",
      problem: "On a physical mobile device, opening Settings immediately displayed the language selection menu.",
      decision: "I identified automatic focus as the problem and requested that the settings dialog open without focusing the language picker.",
      implementation: "Codex adjusted initial focus to the dialog heading instead of the select element, keeping keyboard access to the language picker.",
      validation: "The production build and automated tests passed; the interaction was verified in Chrome touch emulation before and during play. A physical Safari retest was not independently confirmed.",
    },
    conclusion: "The result is a playable public game and an engineering process I can inspect, repeat and improve. I retain responsibility for product decisions, architecture, trade-offs and acceptance; the agent accelerates implementation and verification.",
  },
} as const

const molelings = PORTFOLIO.find(project => project.name === "Molelings")
if (!molelings?.url || !molelings.development || !molelings.caseStudyPath) throw new Error("Missing Molelings portfolio entry")

export const MOLELINGS_ENGINEERING = {
  path: molelings.caseStudyPath,
  markdownPath: "/agentic-engineering/molelings.md",
  title: "Agentic Engineering · Molelings",
  description: "A personal tribute to Lemmings, reimagined for modern browsers with React, an original pixel engine and AI-assisted development.",
  introduction: "Lemmings was one of the games I loved as a child. That is why Molelings was the first of my two agent-assisted games. I had created the original repository back in 2019 under the name Lemmings. Years later, I returned to the idea and renamed it Molelings to give the project its own identity. It is an independent, affectionate tribute to that childhood favourite, reimagined for modern browsers and touchscreens.",
  caseStudy: {
    title: "Building Molelings with an AI coding agent",
    project: molelings.name,
    image: molelings.image,
    url: molelings.url,
    credit: molelings.development.credit,
    milestone: molelings.development.milestone,
    summary: molelings.description,
    metrics: [
      { value: "~32h", label: "Mobile adaptation to three-world build", detail: "Elapsed time for that milestone, not the age of the repository or hours worked." },
      { value: "359/359", label: "Automated tests passing", detail: "Verified on 22 December 2026; one UI test initially timed out at 5s, then the suite passed with a 20s timeout." },
      { value: "3", label: "Distinct worlds", detail: "Cave, Crystal and Flooded, with 29 campaign levels in the published build." },
    ],
    workflow: [
      { title: "Reimagine the original", human: "I defined the look and feel, the mole abilities and the rules of the puzzles. I decided to support portrait and landscape layouts while preserving the original puzzle-solving spirit.", agent: "Codex implemented and iterated on the Canvas 2D game engine, controls and level layouts in response to my feedback." },
      { title: "Build a coherent world", human: "I designed the progression, the three worlds, the portal transitions and the water behaviour. I asked for a consistent visual language and for the movement and skills in cinematics to stay faithful to gameplay.", agent: "Codex implemented pixel-based terrain and water, skill logic, animated transitions and bilingual interfaces." },
      { title: "Verify gameplay and release", human: "I played the levels and challenged changes that affected the visual consistency, mobile usability or ability to solve a puzzle. I specifically required consistent mole and portal sizes across every level.", agent: "Codex added regression tests for terrain, water, skills, asset geometry and campaign behaviour, and prepared the web build for release." },
    ],
    example: {
      title: "Consistent assets across desktop and mobile",
      problem: "Different level layouts could make moles or portals appear at inconsistent sizes, and resizing a portal could affect the terrain around it.",
      decision: "I required the same logical dimensions for the moles and portals in every level, with playable layouts rather than shrinking assets to fit.",
      implementation: "Codex introduced common geometry constants and an automated regression test covering every campaign level in desktop and portrait layouts, including the alternate Shaft layout.",
      validation: "The test checks standard board, hatch, portal and mole geometry, all animation frames on a 13 × 15 logical grid, and clearance around the portal. These are geometry checks, not a guarantee of human solvability; playability is assessed separately.",
    },
    conclusion: "Molelings brought a long-standing personal idea to life. It combines my design decisions and frontend experience with an agent-assisted engineering workflow, while retaining the joy of the game that inspired it.",
  },
} as const

export type AgenticPage = typeof AGENTIC_ENGINEERING | typeof MOLELINGS_ENGINEERING
export const AGENTIC_CASE_STUDIES = [ AGENTIC_ENGINEERING, MOLELINGS_ENGINEERING ] as const

export const agenticEngineeringSchema = (page: AgenticPage) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: page.title,
  description: page.description,
  url: new URL(page.path, PROFILE.site).href,
  author: {
    "@type": "Person",
    "@id": new URL("/#cortesa", PROFILE.site).href,
    name: PROFILE.name,
    url: PROFILE.site,
  },
  image: new URL(page.caseStudy.image, PROFILE.site).href,
})

export function renderAgenticEngineeringMarkdown(page: AgenticPage = AGENTIC_ENGINEERING) {
  const { title, introduction, caseStudy } = page
  const lines = [
    `# ${title}`, "", introduction, "",
    `## ${caseStudy.title}`, "", caseStudy.summary, "", caseStudy.credit, "",
    "### Measured and observed outcomes", "",
    ...caseStudy.metrics.map(metric => `- ${metric.value} — ${metric.label}. ${metric.detail}`),
    "", "### Human decisions and delegated implementation", "",
  ]

  for (const step of caseStudy.workflow) {
    lines.push(`#### ${step.title}`, "", `- My role: ${step.human}`, `- Agent role: ${step.agent}`, "")
  }

  const example = caseStudy.example
  lines.push(`### ${example.title}`, "", `- Problem: ${example.problem}`, `- Decision: ${example.decision}`, `- Implementation: ${example.implementation}`, `- Validation: ${example.validation}`, "", caseStudy.conclusion, "", `[Play ${caseStudy.project}](${caseStudy.url})`, "", `[Case study](${new URL(page.path, PROFILE.site).href})`, "")

  return lines.join("\n")
}
