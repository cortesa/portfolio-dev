import { TECHS } from "../const/techs"

export type PortfolioProject = {
  name: string
  companyName: string
  image: string
  color: string
  url?: string
  caseStudyPath?: string
  description: string
  development?: { credit: string; milestone: string }
  techs: (keyof typeof TECHS)[]
  status?: "in-progress" | "completed" | "archived"
}

export const PORTFOLIO: PortfolioProject[] = [
  {
    name: "Molelings",
    companyName: "Personal project",
    development: {
      credit: "Coded with help from Codex, an AI agent",
      milestone: "About 32 hours to the three-world build",
    },
    image: "/images/projectCovers/molelings.webp",
    color: "#7C6BB3",
    url: "https://molelings.cortesa.net/",
    caseStudyPath: "/agentic-engineering/molelings/",
    description:
      "I built a mobile-first puzzle game inspired by Lemmings, with a custom Canvas 2D engine, destructible terrain, and pixel-based water simulation. Play through three worlds with portrait levels and touch controls designed for phones.",
    techs: [ "REACT", "CODEX" ],
  },
  {
    name: "Last Bastion",
    companyName: "Personal project",
    development: {
      credit: "Coded with help from Codex, an AI agent",
      milestone: "About 12 hours from concept to web release",
    },
    image: "/images/projectCovers/last-bastion.webp",
    color: "#689E88",
    url: "https://dreamy-manatee-326dd9.netlify.app/",
    caseStudyPath: "/agentic-engineering/",
    description:
      "I built a browser-based arcade defense game with a custom Canvas 2D engine. Choose between cannon, wall, EMP, and regeneration upgrades as enemy waves adapt to your loadout. Play with a mouse, keyboard, or touch.",
    techs: [ "TYPESCRIPT", "CODEX" ],
  },
  {
    name: "Yolorekt",
    companyName:"Yolorekt",
    image: "/images/projectCovers/Yolorekt.png",
    color: "#f97316",
    status: "archived",
    description:
      "I have developed YOLOrekt’s real-time prediction platform UI with React, TypeScript, Jotai, and Socket.io, ensuring responsive and tested interfaces. Deployed via AWS Amplify in collaboration with designers and cross-functional teams.",
    techs: [ "REACT", "SOCKET_IO", "JOTAI" ],
  },
  {
    name: "Corn",
    companyName: "Number Group",
    image: "/images/projectCovers/corn_v1.png",
    color: "#955A81",
    url: "https://usecorn.com/",
    description: "At NumberGroup I built and maintained modern, responsive UIs using React, TypeScript and Styled‑Components, managing state and data with Zustand and React Query. I implemented Web3 features via Wagmi and Viem, collaborated through Git and Jira.",
    techs: [ "REACT", "REACT_QUERY", "ZUSTAND" ]
  },
]
