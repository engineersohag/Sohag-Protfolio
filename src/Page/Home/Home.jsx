import React, { Suspense } from 'react';
import Introduction from '../Introduction/Introduction';
import Challenges from '../Challenges/Challenges';
import Services from '../Services/Services';
import Contact from '../Contact/Contact';
import usePageMeta from '../../hooks/usePageMeta';

// Below-the-fold sections are split into separate chunks.
const Projects = React.lazy(() => import('../Projects/Projects'));
const Process = React.lazy(() => import('../Process/Process'));
const WhyMe = React.lazy(() => import('../WhyMe/WhyMe'));
const About = React.lazy(() => import('../About/About'));
const Acheivement = React.lazy(() => import('../Acheivement/Acheivement'));
const Skills = React.lazy(() => import('../Skills/Skills'));

const SectionFallback = () => <div className="min-h-[50vh]" aria-hidden="true" />;

const Home = () => {
    usePageMeta({
        description:
            'সোহাগ হোসেন ব্যবসাকে বাড়তে সাহায্য করেন—ওয়েবসাইট, কাস্টম ওয়েব অ্যাপ্লিকেশন, AI চ্যাটবট, WhatsApp অটোমেশন ও ওয়ার্কফ্লো অটোমেশন। আন্তর্জাতিক প্রজেক্টে কাজ করেন।',
        path: '/',
    });

    return (
        <>
            <Introduction />
            <Challenges />
            <Services />
            <Suspense fallback={<SectionFallback />}>
                <Projects />
                <Process />
                <WhyMe />
                <About />
                <Acheivement />
                <Skills />
            </Suspense>
            <Contact />
        </>
    );
};

export default Home;
