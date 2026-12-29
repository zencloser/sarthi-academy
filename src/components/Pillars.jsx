import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
    Mic,
    Target,
    Users,
    Compass,
    HandHeart,
    ArrowUpRight,
    Lightbulb
} from "lucide-react";

import "./Pillars.css";

const pillars = [
    {
        id: "confidence",
        title: "Self-confidence",
        type: "Core Foundation",
        icon: Mic,
        image: "/images/confidence-new.webp",
        summary: "Trusting one's voice and expressing ideas.",
        description:
            "Helping students believe in their abilities, express thoughts clearly and participate confidently in unfamiliar situations.",
        example:
            "A student who hesitates to speak in class begins sharing ideas, asking questions and participating in group discussions."
    },
    {
        id: "discipline",
        title: "Self-discipline",
        type: "Core Foundation",
        icon: Target,
        image: "/images/discipline-new.webp",
        summary: "Building consistent habits and responsibility.",
        description:
            "Developing responsibility, independence and consistent habits that help students follow through on meaningful goals.",
        example:
            "A student begins managing their study routine and completing responsibilities without repeated reminders."
    },
    {
        id: "training",
        title: "Training",
        type: "Supporting Pillar",
        icon: Users,
        image: "/images/image_2.webp",
        summary: "Learning through practical experiences.",
        description:
            "Structured activities give students opportunities to develop communication, teamwork and leadership through practice.",
        example:
            "A student learns to communicate clearly and take responsibility while working on a group activity."
    },
    {
        id: "skills",
        title: "Life skills",
        type: "Supporting Pillar",
        icon: Compass,
        image: "/images/image_3.webp",
        summary: "Making thoughtful everyday decisions.",
        description:
            "Building practical judgement, communication and problem-solving abilities for situations beyond the classroom.",
        example:
            "A student considers different solutions to an everyday problem before making a thoughtful decision."
    },
    {
        id: "mentorship",
        title: "Mentorship",
        type: "Supporting Pillar",
        icon: HandHeart,
        image: "/images/image_8.webp",
        summary: "Personal guidance and direction.",
        description:
            "Personal guidance helps students reflect on their strengths, understand challenges and identify meaningful opportunities for growth.",
        example:
            "A student explores their interests with a mentor and develops a clearer sense of future direction."
    }
];

const detailImages = {
    confidence: "/images/image_6.webp",
    discipline: "/images/image_7.webp",
    training: "/images/image_2.webp",
    skills: "/images/image_3.webp",
    mentorship: "/images/image_8.webp"
};

export default function Pillars() {

    const [selected, setSelected] = useState(0);
    const reduceMotion = useReducedMotion();

    const activePillar = pillars[selected];
    const ActiveIcon = activePillar.icon;

    return (
        <section id="our-approach" className="pillars-section">

            <div className="container-shell">

                {/* Section heading */}

                <div className="pillars-header">

                    <div>
                        <p className="pillars-eyebrow">
                            The Sarthi Philosophy
                        </p>

                        <h2>Five pillars. One purpose.</h2>
                    </div>

                    <p className="pillars-intro">
                        Building confident, disciplined and life-ready
                        students through practical training, essential
                        life skills and personalized mentorship.
                    </p>

                </div>

                <div className="pillars-layout">

                    {/* Interactive diagram */}

                    <div className="pillars-diagram">

                        <div className="pillar-group-label foundation-label">
                            Core Foundation
                            <span className="pillar-interaction-hint">
                                Select a pillar to explore
                            </span>
                        </div>

                        <div className="foundation-grid">

                            {pillars.slice(0, 2).map((pillar, index) => (

                                <button
                                    key={pillar.id}
                                    className={`foundation-card ${
                                        selected === index ? "selected" : ""
                                    }`}
                                    onClick={() => setSelected(index)}
                                    aria-pressed={selected === index}
                                >

                                    <div className="foundation-image">

                                        <img
                                            src={pillar.image}
                                            alt=""
                                            loading="lazy"
                                        />

                                        <div className="foundation-overlay" />

                                        <h3>{pillar.title}</h3>

                                    </div>

                                    <div className="foundation-summary">
                                        <p>{pillar.summary}</p>
                                        <ArrowUpRight size={16} />
                                    </div>

                                </button>

                            ))}

                        </div>

                        <div className="pillar-bridge" aria-hidden="true" />

                        <div className="pillar-group-label supporting-label">
                            Supporting Pillars
                        </div>

                        <div className="supporting-grid">

                            {pillars.slice(2).map((pillar, index) => {

                                const Icon = pillar.icon;
                                const actualIndex = index + 2;

                                return (
                                    <button
                                        key={pillar.id}
                                        className={`supporting-card ${
                                            selected === actualIndex
                                                ? "selected"
                                                : ""
                                        }`}
                                        onClick={() => setSelected(actualIndex)}
                                        aria-pressed={selected === actualIndex}
                                    >

                                        <div className="supporting-icon">
                                            <Icon size={21} />
                                            <ArrowUpRight size={14} />
                                        </div>

                                        <h3>{pillar.title}</h3>
                                        <p>{pillar.summary}</p>

                                    </button>
                                );
                            })}

                        </div>

                        <div className="outcome-bridge" aria-hidden="true" />

                        <div className="pillar-outcome">
                            <span />
                            A life-ready student
                        </div>

                    </div>

                    {/* Dynamic detail panel */}

                    <div className="pillar-detail">

                        <motion.div
                            key={activePillar.id}
                            initial={reduceMotion ? false : {
                                opacity: 0,
                                y: 10
                            }}
                            animate={{
                                opacity: 1,
                                y: 0
                            }}
                            transition={{ duration: 0.35 }}
                        >

                            <div className="pillar-detail-image">

                                <img
                                    src={detailImages[activePillar.id]}
                                    alt={`Illustrative ${activePillar.title} activity`}
                                    loading="lazy"
                                />

                            </div>

                            <div className="pillar-detail-content">

                                <div className="pillar-detail-category">
                                    <span>{activePillar.type}</span>
                                    <ActiveIcon size={20} />
                                </div>

                                <h3>{activePillar.title}</h3>

                                <p className="pillar-detail-description">
                                    {activePillar.description}
                                </p>

                                <div className="pillar-example">

                                    <h4>
                                        <Lightbulb size={16} />
                                        Real-life example
                                    </h4>

                                    <p>{activePillar.example}</p>

                                </div>

                            </div>

                        </motion.div>

                    </div>

                </div>

            </div>

        </section>
    );
}