import { useState, useEffect, useRef } from "react";

import {
    motion,
    AnimatePresence,
    useReducedMotion
} from "motion/react";

import {
    Search,
    Blocks,
    Lightbulb,
    Sprout
} from "lucide-react";

import "./GrowthJourney.css";

const stages = [
    {
        id: "discover",
        name: "Discover",
        title: "Understand your potential.",
        icon: Search,
        image: "/images/image_9.webp",
        description:
            "Explore personal strengths, interests and opportunities for growth. Every meaningful development journey begins with understanding the individual."
    },
    {
        id: "build",
        name: "Build",
        title: "Strengthen your foundation.",
        icon: Blocks,
        image: "/images/image_7.webp",
        description:
            "Develop confidence, self-discipline, communication and consistent habits that support personal growth."
    },
    {
        id: "apply",
        name: "Apply",
        title: "Turn learning into action.",
        icon: Lightbulb,
        image: "/images/image_2.webp",
        description:
            "Put knowledge and abilities into practice through meaningful activities, collaboration and real-life experiences."
    },
    {
        id: "grow",
        name: "Grow",
        title: "Continue moving forward.",
        icon: Sprout,
        image: "/images/image_11.webp",
        description:
            "Reflect on progress, develop independence and explore future possibilities with greater confidence and clarity."
    }
];

export default function GrowthJourney() {

    const [selected, setSelected] = useState(0);

    const stageRefs = useRef([]);
    const reduceMotion = useReducedMotion();

    const active = stages[selected];

    /* Detect the active stage while scrolling */

    useEffect(() => {

        let frame = 0;

        function updateStage() {

            const target = window.innerHeight * 0.52;

            let nearestIndex = 0;
            let nearestDistance = Infinity;

            stageRefs.current.forEach((element, index) => {

                if (!element) return;

                const bounds = element.getBoundingClientRect();

                const center = bounds.top + bounds.height / 2;
                const distance = Math.abs(center - target);

                if (distance < nearestDistance) {
                    nearestDistance = distance;
                    nearestIndex = index;
                }

            });

            setSelected(nearestIndex);
        }

        function handleScroll() {

            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(updateStage);

        }

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        window.addEventListener("resize", handleScroll);

        updateStage();

        return () => {

            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);

            cancelAnimationFrame(frame);

        };

    }, []);

    /* Direct stage navigation */

    function selectStage(index) {

        stageRefs.current[index]?.scrollIntoView({
            behavior: reduceMotion ? "instant" : "smooth",
            block: "center"
        });

    }

    return (
        <section id="growth-journey" className="growth-section">

            <div className="container-shell">

                {/* Section heading */}

                <div className="growth-header">

                    <div>

                        <p className="growth-eyebrow">
                            Illustrative Growth Journey
                        </p>

                        <h2>
                            From potential
                            <span> to progress.</span>
                        </h2>

                    </div>

                    <p className="growth-intro">
                        A journey of discovering strengths,
                        building essential abilities and
                        growing through real-life experiences.
                    </p>

                </div>

                <div className="growth-layout">

                    {/* Sticky cinematic experience */}

                    <div className="growth-sticky">

                        <div className="growth-visual">

                            <AnimatePresence initial={false}>

                                <motion.img
                                    key={active.id}
                                    src={active.image}
                                    alt={`Illustrative ${active.name} stage`}
                                    className="growth-photo"
                                    initial={{
                                        opacity: 0,
                                        scale: reduceMotion ? 1 : 1.04
                                    }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1
                                    }}
                                    exit={{
                                        opacity: 0
                                    }}
                                    transition={{
                                        duration: reduceMotion ? 0 : 0.6
                                    }}
                                />

                            </AnimatePresence>

                            <div className="growth-overlay" />

                            <div className="growth-visual-caption">

                                <motion.div
                                    key={active.id}
                                    initial={{
                                        opacity: 0,
                                        y: reduceMotion ? 0 : 10
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0
                                    }}
                                    transition={{
                                        duration: reduceMotion ? 0 : 0.4
                                    }}
                                >

                                    <p>
                                        Stage {selected + 1} of {stages.length}
                                    </p>

                                    <h3>{active.name}</h3>

                                </motion.div>

                            </div>

                        </div>

                        {/* Progress navigation */}

                        <div className="growth-progress">

                            {stages.map((stage, index) => (

                                <button
                                    key={stage.id}
                                    className={`growth-progress-button ${
                                        selected === index ? "active" : ""
                                    }`}
                                    onClick={() => selectStage(index)}
                                    aria-current={
                                        selected === index
                                            ? "step"
                                            : undefined
                                    }
                                >

                                    <span>{stage.name}</span>

                                    <div className="growth-progress-track">

                                        <div
                                            className={`growth-progress-fill ${
                                                index <= selected
                                                    ? "filled"
                                                    : ""
                                            }`}
                                        />

                                    </div>

                                </button>

                            ))}

                        </div>

                        <p className="growth-note">
                            An illustrative journey,
                            adaptable to each student's pace.
                        </p>

                    </div>

                    {/* Scroll-driven stages */}

                    <div className="growth-stages">

                        {stages.map((stage, index) => {

                            const Icon = stage.icon;

                            return (

                                <article
                                    key={stage.id}
                                    ref={(element) => {
                                        stageRefs.current[index] = element;
                                    }}
                                    className={`growth-stage ${
                                        selected === index ? "active" : ""
                                    }`}
                                >

                                    <div className="growth-stage-icon">
                                        <Icon size={24} />
                                    </div>

                                    <div className="growth-stage-content">

                                        <p className="growth-stage-name">
                                            {stage.name}
                                        </p>

                                        <h3>{stage.title}</h3>

                                        <p>{stage.description}</p>

                                    </div>

                                </article>
                            );

                        })}

                    </div>

                </div>

            </div>

        </section>
    );
}