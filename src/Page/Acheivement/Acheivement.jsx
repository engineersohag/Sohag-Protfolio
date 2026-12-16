import React from 'react';
import { FaMedal, FaCode, FaTrophy } from 'react-icons/fa';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import Reveal from '../../Components/Reveal/Reveal';

const achievements = [
    {
        id: 1,
        title: "NSDA সরকারি সনদ, লেভেল-৩",
        description: "ওয়েব ডিজাইন ও ডেভেলপমেন্টে National Skill Development Authority (NSDA)-এর সরকারি সনদ (লেভেল-৩)। ফ্রন্টএন্ড ও ব্যাকএন্ড, দুই দিকেই সনদপ্রাপ্ত দক্ষতা।",
        icon: FaCode
    },
    {
        id: 2,
        title: "সেরা প্রজেক্ট শোকেস পুরস্কার",
        description: "DUET Robotics Club-এর DUET Techfest-এ 'Life Line' প্রজেক্ট নিয়ে ফার্স্ট রানার-আপ। কারিগরি উদ্ভাবন ও প্রোটোটাইপিংয়ের স্বীকৃতি।",
        icon: FaMedal
    },
    {
        id: 3,
        title: "সেরা বক্তা পুরস্কার",
        description: "আন্তঃবিভাগ বিতর্ক প্রতিযোগিতায় সেরা বক্তা। জনসমক্ষে কথা, কারিগরি যোগাযোগ ও বিশ্লেষণী উপস্থাপনার স্বীকৃতি।",
        icon: FaTrophy
    }
];

const Acheivement = () => (
    <section id="achievements" aria-labelledby="achievements-title" className="pb-20 md:pb-28">
        <div className="container-x">
            <SectionHeader
                id="achievements-title"
                eyebrow="স্বীকৃতি"
                title="সনদ ও অর্জন"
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
