import React from "react";
import { HiArrowUpRight } from "react-icons/hi2";
import { FaGooglePlay, FaGithub } from "react-icons/fa";
import ProjectImage from "../../ProjectImage/ProjectImage";

/**
 * Card for real, existing portfolio projects. Renders project data exactly as
 * provided in /public/projects.json.
 */
const ProjectCard = ({ project, onDetailsClick, className = "" }) => {
  const {
    title,
    description,
    technologies,
    image,
    liveLink,
    appLink,
    "githubLink-client": githubClient,
  } = project;
  const hasLive = liveLink && liveLink !== "#";

  return (
    <article className={`card-surface card-surface-hover group flex h-full flex-col overflow-hidden ${className}`}>
      <button
        type="button"
        onClick={() => onDetailsClick(project)}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-base-200 text-left"
        aria-label={`View details for ${title}`}
      >
        <ProjectImage
          src={image}
          alt={`Screenshot of ${title}`}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#0b1220]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          {hasLive || appLink ? "Live product" : "Production work"}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-lg font-bold leading-snug text-base-content line-clamp-2">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-base-content/70 line-clamp-3">{description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {technologies?.slice(0, 5).map((tech) => (
            <li key={tech} className="chip !text-[11px]">
              {tech}
            </li>
          ))}
          {technologies?.length > 5 && (
            <li className="chip !text-[11px]">+{technologies.length - 5} more</li>
          )}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-base-content/10 pt-4 mt-5">
          <button
            type="button"
            onClick={() => onDetailsClick(project)}
            className="text-sm font-semibold text-primary hover:underline"
          >
            View details
          </button>
          {hasLive && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-base-content/70 hover:text-base-content"
            >
              Live website <HiArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {appLink && (
            <a
              href={appLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-base-content/70 hover:text-base-content"
            >
              <FaGooglePlay className="h-3.5 w-3.5" /> Google Play
            </a>
          )}
          {githubClient && (
            <a
              href={githubClient}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-base-content/70 hover:text-base-content"
            >
              <FaGithub className="h-3.5 w-3.5" /> GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
