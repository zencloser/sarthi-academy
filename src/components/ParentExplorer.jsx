import { useState, useRef } from "react";

import {
    motion,
    AnimatePresence,
    useReducedMotion
} from "motion/react";

import {
    Mic,
    CalendarCheck,
    Lightbulb,
    Compass,
    Target,
    ArrowUpRight,
    ArrowLeft,
    ArrowRight
} from "lucide-react";

import "./ParentExplorer.css";

const concerns = [
    {
        id: "confidence",
        title: "Confidence",
        subtitle: "Speaking & presence",
        icon: Mic,
        pillar: "Self-confidence",
        type: "Core Foundation",
        image: "/images/image_5.webp",
        question: "My child hesitates to speak in front of others.",
        description:
            "Encourage children to express their ideas and develop confidence in supportive, low-pressure environments.",
        suggestion:
            "Ask your child to explain a favourite topic to family members."
    },
    {
        id: "discipline",
        title: "Discipline",
        subtitle: "Daily consistency",
        icon: CalendarCheck,
        pillar: "Self-discipline",
        type: "Core Foundation",
        image: "/images/image_9.webp",
        question: "My child struggles to maintain a consistent routine.",
        description:
            "Help children develop manageable habits and take ownership of everyday responsibilities.",
        suggestion:
            "Create a simple daily routine together and let your child track their progress."
    },
    {
        id: "practical",
        title: "Practical learning",
        subtitle: "Applying ideas",
        icon: Lightbulb,
        pillar: "Training",
        type: "Supporting Pillar",
        image: "/images/image_7.webp",
        question: "My child understands concepts but struggles to apply them.",
        description:
            "Give children opportunities to connect classroom knowledge with practical everyday experiences.",
        suggestion:
            "Work together on a small practical project at home."
    },
    {
        id: "life-skills",
        title: "Life skills",
        subtitle: "Everyday judgement",
        icon: Compass,
        pillar: "Life skills",
        type: "Supporting Pillar",
        image: "/images/image_3.webp",
        question: "My child finds everyday decisions difficult.",
        description:
            "Encourage independent thinking, problem-solving and thoughtful consideration of different choices.",
        suggestion:
            "Let your child plan a small family activity within a simple budget."
    },
    {
        id: "direction",
        title: "Future direction",
        subtitle: "Purpose & clarity",
        icon: Target,
        pillar: "Mentorship",
        type: "Supporting Pillar",
        image: "/images/image_8.webp",
        question: "My child is unsure about their strengths and future goals.",
        description:
            "Create opportunities for children to explore their interests without pressure to make immediate decisions.",
        suggestion:
            "Discuss which activities your child enjoys and why."
    }
];

export default function ParentExplorer() {

    const [selected, setSelected] = useState(null);
    const reduceMotion = useReducedMotion();

    const lastSelected = useRef(null);
    const pendingFocus = useRef(null);

    function selectConcern(index) {

        lastSelected.current = index;
        pendingFocus.current = "result";

        setSelected(index);
    }

    function returnToChoices() {

        pendingFocus.current = "selection";

        setSelected(null);
    }

    const active = selected !== null
        ? concerns[selected]
        : null;

    const transition = {
        duration: reduceMotion ? 0 : 0.4,
        ease: [0.22, 1, 0.36, 1]
    };

    return (
        <section id="for-parents" className="parent-section">

            <div className="container-shell">

                <motion.div
                    layout={!reduceMotion}
                    className="parent-experience"
                    transition={transition}
                >

                    <AnimatePresence mode="wait" initial={false}>

                        {/* SCREEN 1: Choose a concern */}

                        {selected === null ? (

                            <motion.div
                                key="selection"
                                className="parent-selection"
                                initial={{
                                    opacity: 0,
                                    y: reduceMotion ? 0 : 15
                                }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{
                                    opacity: 0,
                                    y: reduceMotion ? 0 : -15
                                }}
                                transition={transition}
                            >

                                <div className="parent-selection-header">

                                    <p className="parent-eyebrow">
                                        For Parents
                                    </p>

                                    <h2>
                                        What is your child
                                        <span> struggling with?</span>
                                    </h2>

                                    <p className="parent-intro">
                                        Every child is different. Let's explore
                                        where they need support.
                                    </p>

                                </div>

                                <div className="parent-question-grid">

                                    {concerns.map((concern, index) => {

                                        const Icon = concern.icon;

                                        return (
                                            <button
                                                key={concern.id}
                                                className="parent-question-option"
                                                onClick={() => selectConcern(index)}
                                                ref={(element) => {

                                                    if (
                                                        element &&
                                                        pendingFocus.current === "selection" &&
                                                        lastSelected.current === index
                                                    ) {
                                                        pendingFocus.current = null;

                                                        element.focus({
                                                            preventScroll: true
                                                        });
                                                    }

                                                }}
                                            >

                                                <div className="parent-option-icon">
                                                    <Icon size={24} />
                                                </div>

                                                <div className="parent-option-text">
                                                    <h3>{concern.title}</h3>
                                                    <p>{concern.question}</p>
                                                </div>

                                                <ArrowRight
                                                    size={18}
                                                    className="parent-option-arrow"
                                                />

                                            </button>
                                        );

                                    })}

                                </div>

                            </motion.div>

                        ) : (

                            /* SCREEN 2: Reveal relevant guidance */

                            <motion.div
                                key={active.id}
                                className="parent-result"
                                initial={{
                                    opacity: 0,
                                    scale: reduceMotion ? 1 : 0.98
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1
                                }}
                                exit={{
                                    opacity: 0,
                                    scale: reduceMotion ? 1 : 0.98
                                }}
                                transition={transition}
                            >

                                <div className="parent-result-navigation">

                                    <button
                                        className="parent-back"
                                        onClick={returnToChoices}
                                    >
                                        <ArrowLeft size={18} />
                                        Explore another concern
                                    </button>

                                </div>

                                <div className="parent-detail-layout">

                                    <div className="parent-image">

                                        <img
                                            src={active.image}
                                            alt={`Illustrative ${active.title} activity`}
                                        />

                                        <span className="parent-image-label">
                                            {active.type}
                                        </span>

                                    </div>

                                    <div className="parent-detail-content">

                                        <div className="parent-pillar">

                                            <p>Relevant Sarthi pillar</p>

                                            <h4>{active.pillar}</h4>

                                        </div>

                                        <h3
                                            className="parent-question"
                                            tabIndex={-1}
                                            ref={(element) => {

                                                if (
                                                    element &&
                                                    pendingFocus.current === "result"
                                                ) {
                                                    pendingFocus.current = null;

                                                    element.focus({
                                                        preventScroll: true
                                                    });
                                                }

                                            }}
                                        >
                                            “{active.question}”
                                        </h3>

                                        <p className="parent-description">
                                            {active.description}
                                        </p>

                                        <div className="parent-suggestion">

                                            <h4>
                                                <Lightbulb size={18} />
                                                Try this at home
                                            </h4>

                                            <p>{active.suggestion}</p>

                                        </div>

                                        <div className="parent-result-footer">

                                            <a href="https://sarthi.graphy.com/">
                                                Discuss with a Mentor
                                                <ArrowUpRight size={17} />
                                            </a>

                                            <p>
                                                A conversation starter,
                                                not a formal assessment.
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </motion.div>

                        )}

                    </AnimatePresence>

                </motion.div>

            </div>

        </section>
    );
}