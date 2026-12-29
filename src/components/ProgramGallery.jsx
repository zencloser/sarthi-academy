import { useState } from "react";

import {
    motion,
    AnimatePresence,
    useReducedMotion
} from "motion/react";

import {
    ArrowUpRight,
    ArrowRight,
    Users,
    Target,
    HandHeart
} from "lucide-react";

import "./ProgramGallery.css";

const programs = [
    {
        id: "leadership",
        title: "Leadership & Life Skills Training",
        category: "Experiential group learning",
        icon: Users,
        image: "/images/image_6.webp",
        description:
            "Develop communication, leadership and teamwork through interactive group learning and meaningful practical experiences."
    },
    {
        id: "personalized",
        title: "Personalized Leadership & Life Skills Training",
        category: "Tailored skill development",
        icon: Target,
        image: "/images/image_7.webp",
        description:
            "Focused learning adapted to individual needs, helping students strengthen confidence, discipline and essential life skills."
    },
    {
        id: "mentorship",
        title: "Personal Mentorship",
        category: "Individual guidance",
        icon: HandHeart,
        image: "/images/image_8.webp",
        description:
            "One-to-one guidance that helps students discover their strengths, identify meaningful goals and develop a clearer sense of direction."
    }
];

export default function ProgramGallery() {

    const [selected, setSelected] = useState(0);
    const reduceMotion = useReducedMotion();

    return (
        <section id="programs" className="program-section">

            <div className="container-shell">

                {/* Header */}

                <div className="program-header">

                    <div>

                        <p className="program-eyebrow">
                            Our Programs
                        </p>

                        <h2>
                            Different paths.
                            <span> Meaningful growth.</span>
                        </h2>

                    </div>

                    <p className="program-intro">
                        Every student has different needs.
                        Explore the approach that best supports
                        your child's development.
                    </p>

                </div>

                {/* Expanding cinematic panels */}

                <div className="program-gallery">

                    {programs.map((program, index) => {

                        const isActive = selected === index;
                        const Icon = program.icon;

                        return (

                            <article
                                key={program.id}
                                className={`program-panel ${
                                    isActive ? "active" : ""
                                }`}
                            >

                                {/* Background photograph */}

                                <img
                                    src={program.image}
                                    alt={`Illustrative ${program.title} session`}
                                    className="program-photo"
                                    loading="lazy"
                                />

                                <div className="program-overlay" />

                                {/* Clickable panel */}

                                <button
                                    className="program-select"
                                    onClick={() => setSelected(index)}
                                    aria-label={`Explore ${program.title}`}
                                    aria-pressed={isActive}
                                />

                                {/* Top icon */}

                                <div className="program-panel-top">

                                    <div className="program-icon">
                                        <Icon size={22} />
                                    </div>

                                    <div className="program-expand-icon">

                                        {isActive ? (
                                            <ArrowUpRight size={20} />
                                        ) : (
                                            <ArrowRight size={20} />
                                        )}

                                    </div>

                                </div>

                                {/* Panel content */}

                                <div className="program-panel-content">

                                    <p className="program-category">
                                        {program.category}
                                    </p>

                                    <h3>{program.title}</h3>

                                    {/* Reveal active program details */}

                                    <AnimatePresence initial={false}>

                                        {isActive && (

                                            <motion.div
                                                key={program.id}
                                                className="program-expanded"
                                                initial={{
                                                    opacity: 0,
                                                    height: 0
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    height: "auto"
                                                }}
                                                exit={{
                                                    opacity: 0,
                                                    height: 0
                                                }}
                                                transition={{
                                                    duration:
                                                        reduceMotion ? 0 : 0.4,
                                                    ease: [0.22, 1, 0.36, 1]
                                                }}
                                            >

                                                <p className="program-description">
                                                    {program.description}
                                                </p>

                                                <a
                                                    href="https://sarthi.graphy.com/"
                                                    className="program-cta"
                                                >
                                                    Explore Programs
                                                    <ArrowUpRight size={17} />
                                                </a>

                                            </motion.div>

                                        )}

                                    </AnimatePresence>

                                </div>

                            </article>
                        );

                    })}

                </div>

                <p className="program-hint">
                    Select a program to explore its approach.
                </p>

            </div>

        </section>
    );
}