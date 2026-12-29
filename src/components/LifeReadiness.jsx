import { Plus, Equal } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import "./LifeReadiness.css";

export default function LifeReadiness() {

    const reduceMotion = useReducedMotion();

    return (
        <section
            id="life-readiness"
            className="readiness-section"
        >

            <div className="container-shell">

                {/* Section heading */}

                <div className="readiness-header">

                    <h2>
                        Good marks matter.
                        <span>So does being ready for life.</span>
                    </h2>

                    <p>
                        Academic education builds knowledge. Real life also
                        requires confidence, discipline, communication and
                        thoughtful decision-making. Sarthi helps students
                        develop these complementary capabilities.
                    </p>

                </div>

                {/* Cinematic comparison */}

                <motion.div
                    className="readiness-comparison"
                    initial={reduceMotion ? false : {
                        opacity: 0,
                        y: 20
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                >

                    {/* Academic knowledge */}

                    <article className="readiness-panel">

                        <img
                            src="/images/image_4.webp"
                            alt="Textbooks and notebooks on a study table"
                            loading="lazy"
                        />

                        <div className="readiness-overlay" />

                        <div className="readiness-panel-content">

                            <h3>Academic knowledge</h3>

                            <p className="readiness-subtitle">
                                Knowing the answer.
                            </p>

                            <ul className="readiness-tags">
                                <li>Subject knowledge</li>
                                <li>Examinations</li>
                                <li>Academic achievement</li>
                            </ul>

                        </div>

                    </article>

                    {/* Connecting symbol */}

                    <div
                        className="readiness-plus"
                        aria-hidden="true"
                    >
                        <Plus size={22} />
                    </div>

                    {/* Real-life capabilities */}

                    <article className="readiness-panel">

                        <img
                            src="/images/image_2.webp"
                            alt="Illustrative practical learning workshop"
                            loading="lazy"
                        />

                        <div className="readiness-overlay" />

                        <div className="readiness-panel-content">

                            <h3>Real-life capabilities</h3>

                            <p className="readiness-subtitle">
                                Knowing how to respond when there
                                is no answer key.
                            </p>

                            <ul className="readiness-tags">
                                <li>Self-confidence</li>
                                <li>Responsibility</li>
                                <li>Communication</li>
                                <li>Decision-making</li>
                            </ul>

                        </div>

                    </article>

                </motion.div>

                {/* Combined outcome */}

                <div className="readiness-outcome">

                    <span>Academic knowledge</span>

                    <div className="readiness-operator">
                        <Plus size={16} />
                    </div>

                    <span>Life skills</span>

                    <div className="readiness-operator">
                        <Equal size={16} />
                    </div>

                    <strong>A well-prepared student.</strong>

                </div>

            </div>

        </section>
    );
}