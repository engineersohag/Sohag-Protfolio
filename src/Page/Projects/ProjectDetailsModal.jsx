import React, { useEffect, useRef } from 'react';
import { FaExternalLinkAlt, FaGithub, FaGooglePlay } from 'react-icons/fa';
import { HiXMark } from 'react-icons/hi2';
import ProjectImage from '../../Components/ProjectImage/ProjectImage';

/**
 * Details dialog for existing (real) projects. All text comes unchanged from
 * /public/projects.json.
 */
const ProjectDetailsModal = ({ project, onClose }) => {
    const closeRef = useRef(null);

    useEffect(() => {
        if (!project) return undefined;
        const previouslyFocused = document.activeElement;
        const { overflow } = document.body.style;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();
        const onKey = (e) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = overflow;
            window.removeEventListener('keydown', onKey);
            previouslyFocused?.focus?.();
        };
    }, [project, onClose]);

    if (!project) return null;

    const {
        "githubLink-client": githubClient,
        "githubLink-server": githubServer,
    } = project;

    return (
        <div
            className="fixed inset-0 z-[70] flex items-end justify-center bg-[#0b1220]/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-dialog-title"
                className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-base-content/10 bg-base-100 shadow-2xl sm:rounded-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-4 border-b border-base-content/10 px-6 py-4">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Production project</p>
                        <h2 id="project-dialog-title" className="mt-1 text-xl font-bold leading-snug text-base-content md:text-2xl">
                            {project.title}
                        </h2>
                    </div>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        className="grid h-10 w-10 flex-none place-items-center rounded-full text-base-content/70 hover:bg-base-200 hover:text-base-content"
                        aria-label="Close project details"
                    >
                        <HiXMark className="h-6 w-6" />
                    </button>
                </div>

                <div className="overflow-y-auto">
                    <div className="space-y-7 p-6">
                        <div className="overflow-hidden rounded-xl border border-base-content/10 bg-base-200">
                            <ProjectImage
                                src={project.image}
                                alt={`Screenshot of ${project.title}`}
                                loading="eager"
                                className="h-auto w-full object-cover"
                            />
                        </div>

                        <p className="text-sm leading-relaxed text-base-content/80 md:text-base">
                            {project.description}
                        </p>

                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">
                                Technologies & Highlights
                            </h3>
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {project.technologies?.map((tech, i) => (
                                    <li key={i} className="chip">{tech}</li>
                                ))}
                            </ul>
                        </div>

                        {project.challenges && project.challenges.length > 0 && (
                            <div>
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">
                                    Key Highlights & Architecture
                                </h3>
                                <ul className="mt-3 space-y-2.5">
                                    {project.challenges.map((challenge, index) => (
                                        <li key={index} className="flex gap-3 text-sm leading-relaxed text-base-content/80 md:text-base">
                                            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-primary" aria-hidden="true" />
                                            <span>{challenge}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="flex flex-wrap gap-3 border-t border-base-content/10 pt-5">
                            {project.liveLink && project.liveLink !== '#' && (
                                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn-brand">
                                    <FaExternalLinkAlt className="h-3.5 w-3.5" /> Live Website
                                </a>
                            )}
                            {project.appLink && (
                                <a href={project.appLink} target="_blank" rel="noopener noreferrer" className="btn-ghost-brand">
                                    <FaGooglePlay className="h-3.5 w-3.5" /> Google Play
                                </a>
                            )}
                            {githubClient && (
                                <a href={githubClient} target="_blank" rel="noopener noreferrer" className="btn-ghost-brand">
                                    <FaGithub /> View Code
                                </a>
                            )}
                            {githubServer && (
                                <a href={githubServer} target="_blank" rel="noopener noreferrer" className="btn-ghost-brand">
                                    <FaGithub /> Server Code
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetailsModal;
