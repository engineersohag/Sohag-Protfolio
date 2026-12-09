import React, { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import ProjectExplorer from './ProjectExplorer';
import { FILTER_IDS } from '../../data/projectGroups';

const validGroup = (g) => (g && FILTER_IDS.includes(g) ? g : 'all');
const validStatus = (s) => (s === 'real' || s === 'concept' ? s : 'all');

/**
 * Work section (home) and the full /projects page. Real projects are loaded
 * unchanged from /projects.json; concept projects are always labelled.
 */
const Projects = ({ showAllProjects = false }) => {
    const [params, setParams] = useSearchParams();

    const syncUrl = useCallback(
        ({ group, status }) => {
            const next = new URLSearchParams();
            if (group !== 'all') next.set('category', group);
            if (status !== 'all') next.set('status', status);
            setParams(next, { replace: true });
        },
        [setParams],
    );

    if (showAllProjects) {
        return (
            <div className="container-x pt-32 pb-24">
                <SectionHeader
                    as="h1"
                    eyebrow="Portfolio"
                    title="Projects & case studies"
                    subtitle="Production platforms I have built or contributed to, followed by clearly labelled concept solutions showing how I approach common business problems."
                />
                <ProjectExplorer
                    initialGroup={validGroup(params.get('category'))}
                    initialStatus={validStatus(params.get('status'))}
                    onChange={syncUrl}
                />
            </div>
        );
    }

    return (
        <section id="work" aria-labelledby="work-title" className="section">
            <div className="container-x">
                <SectionHeader
                    id="work-title"
                    eyebrow="Selected work"
                    title="Real platforms and practical solution designs"
                    subtitle="Production projects for live businesses, alongside clearly labelled concept solutions for the industries and problems I focus on."
                />
                <ProjectExplorer
                    compact
                    pageSize={6}
                    allowMore={false}
                    footer={({ total, group, loading }) => (
                        <div className="mt-10 text-center">
                            <Link
                                to={group === 'all' ? '/projects' : `/projects?category=${group}`}
                                className="btn-ghost-brand"
                            >
                                {loading ? 'View all projects' : `View all ${total} projects`} <HiArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    )}
                />
            </div>
        </section>
    );
};

export default Projects;
