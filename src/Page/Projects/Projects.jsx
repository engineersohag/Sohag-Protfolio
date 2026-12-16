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
                    eyebrow="পোর্টফোলিও"
                    title="প্রজেক্ট ও কেস স্টাডি"
                    subtitle="যে প্রোডাকশন প্ল্যাটফর্ম তৈরি বা অবদান রেখেছি, তারপর স্পষ্ট চিহ্নিত কনসেপ্ট সমাধান—সাধারণ ব্যবসায়িক সমস্যায় আমার পদ্ধতি।"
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
                    eyebrow="নির্বাচিত কাজ"
                    title="বাস্তব প্ল্যাটফর্ম ও ব্যবহারিক সমাধান"
                    subtitle="লাইভ ব্যবসার প্রোডাকশন প্রজেক্ট, এবং যে খাত ও সমস্যায় আমি কাজ করি সেগুলোর স্পষ্ট চিহ্নিত কনসেপ্ট সমাধান।"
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
                                {loading ? 'সব প্রজেক্ট' : `সব ${total}টি প্রজেক্ট`} <HiArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    )}
                />
            </div>
        </section>
    );
};

export default Projects;
