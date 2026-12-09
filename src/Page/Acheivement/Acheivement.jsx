import React from 'react';
import { FaMedal, FaCode, FaTrophy } from 'react-icons/fa';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import Reveal from '../../Components/Reveal/Reveal';

const achievements = [
    {
        id: 1,
        title: "NSDA Government Certified Level-3",
        description: "Achieved National Skill Development Authority (NSDA) Government Certification (Level-3) in Web Design & Development, demonstrating certified competency across front-end and back-end web engineering standards.",
        icon: FaCode
    },
    {
        id: 2,
        title: "Best Project Showcase Award",
        description: "Secured First Runner-Up with the 'Life Line' project at DUET Robotics Club's prestigious DUET Techfest, recognizing technical innovation and creative product prototyping.",
        icon: FaMedal
    },
    {
        id: 3,
        title: "Best Speaker Award",
        description: "Honored with the Best Speaker Award at the Inter-Department Debate Competition, validating excellence in public speaking, technical communication, and analytical presentation skills.",
        icon: FaTrophy
    }
];

const Acheivement = () => (
    <section id="achievements" aria-labelledby="achievements-title" className="pb-20 md:pb-28">
        <div className="container-x">
            <SectionHeader
                id="achievements-title"
                eyebrow="Recognition"
                title="Certifications & achievements"
            />
            <div className="grid gap-5 md:grid-cols-3">
                {achievements.map((achievement, i) => {
                    const Icon = achievement.icon;
                    return (
                        <Reveal key={achievement.id} delay={i * 0.05} className="h-full">
                            <article className="card-surface h-full p-6 md:p-7">
                                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                                    <Icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <h3 className="mt-5 text-lg font-bold text-base-content">{achievement.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-base-content/70">{achievement.description}</p>
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </div>
    </section>
);

export default Acheivement;
