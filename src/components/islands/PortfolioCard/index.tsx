import clsx from "clsx"
import { useState, type ReactElement, useCallback } from "react"

import type { PortfolioProject } from "@/contents/portfolio"
import { coverTransitionName } from "@/lib/projectTransition"

import style from "./portfolioCard.module.css"

type PortfolioProps={
  project: PortfolioProject
  children: ReactElement
}

export function PortfolioCardIsland ({ project, children }: PortfolioProps) {
  const [ expand, setExpand ] = useState(false)
  const hasManyTechs = project.techs.length > 2;
  const destination = project.caseStudyPath ?? project.url;

  const handleMouseEnter = useCallback(() => setExpand(true), []);
  const handleMouseLeave = useCallback(() => setExpand(false), []);

  const cardContent = (
    <div
      className={clsx(
        style.content,
        !destination && style.inactiveContent,
        expand && style.expanded
      )}
      style={{
        ["--shadow-color" as string]: project.color,
      }}
    >
      <div className={style.imageContainer}>
        {project.status === "in-progress" && (
          <div
            className={style.imageOverlay}
            style={{ backgroundColor: project.color }}
            role="status"
            aria-label="Project in progress"
          >
            IN PROGRESS
          </div>
        )}
        <img
          src={project.image}
          alt={`${project.name} project preview`}
          className={`h-[150px] min-h-[150px] w-full object-cover object-top`}
          loading="lazy"
          data-cover-transition={project.caseStudyPath ? coverTransitionName(project.name) : undefined}
          style={project.caseStudyPath ? { viewTransitionName: coverTransitionName(project.name) } : undefined}
          onError={(e) => {
            e.currentTarget.src = "/images/projectCovers/fallback.png"
          }}
        />
      </div>
      <div className="flex flex-col items-center w-full gap-2">
        <div
          className={clsx(
            "w-full flex flex-row items-center justify-between transition-all duration-500 ease-in-out",
            expand ? "p-4" : "p-0"
          )}
        >
          <h3 className="self-start text-xl font-bold text-yellow-200">
            <span className="sr-only">Project name: </span>
            {project.name}
          </h3>
          <h3 className="text-sm text-gray-300">
            <span className="sr-only">Company: </span>
            {project.companyName}
          </h3>
        </div>
      </div>
      {project.development && (
        <p className={clsx(style.development, expand && style.expandedDevelopment)}>
          <span>{project.development.credit}</span>
          <strong>{project.development.milestone}</strong>
        </p>
      )}
      <p
        className={clsx(
          "relative w-full text-sm font-light text-pretty transition-all duration-500 ease-in-out",
          expand ? "whitespace-normal" : "truncate",
          expand ? "p-4" : "p-0",
          "before:absolute before:left-0 before:bottom-[-2px] before:bg-gradient-to-t",
          "before:from-[rgba(36,36,36,1)] before:to-[rgba(36,36,36,0)]",
          "before:h-full before:w-full",
          expand ? "before:opacity-0" : "before:opacity-100",
          "before:transition-opacity before:duration-500 before:ease-in-out"
        )}
        aria-label="Project description"
      >
        {project.description}
      </p>
      <div className={clsx(style.techRow, expand && style.expandedTechRow)}>
        <div className={clsx(style.techTrack, expand && hasManyTechs && style.scrollMarquee)}>
          <div className={style.techGroup}>
            {children}
          </div>
          {hasManyTechs && (
            <div className={style.techGroup} aria-hidden="true">
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  )

  if (!destination) {
    return (
      <article
        className={clsx(style.container, style.inactiveContainer)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={`${project.name} project from ${project.companyName}`}
      >
        {cardContent}
      </article>
    )
  }

  return (
    <a
      href={destination}
      target={project.caseStudyPath ? undefined : "_blank"}
      rel={project.caseStudyPath ? undefined : "noopener noreferrer"}
      className={clsx(style.container, project.development && style.withDevelopment)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      aria-label={project.caseStudyPath ? `Read ${project.name} case study` : `View ${project.name} project from ${project.companyName}`}
    >
      {cardContent}
    </a>
  )
}
