import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import "./Closing.css";

export default function ClosingCTA() {

    const reduceMotion = useReducedMotion();

    return (
        <section id="contact" className="closing-section">

            <div className="container-shell closing-layout">

                <motion.div
                    className="closing-content"
                    initial={reduceMotion ? false : {
                        opacity: 0,
                        y: 20
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.7
                    }}
                >

                    <p className="closing-eyebrow">
                        Begin the Conversation
                    </p>

                    <h2>
                        Their future is more
                        <span>than a report card.</span>
                    </h2>

                    <p className="closing-description">
                        Start a conversation about your child's journey
                        towards confidence, independence and
                        real-life preparedness.
                    </p>

                    <a
                        href="https://sarthi.graphy.com/"
                        className="closing-cta"
                    >
                        Talk to a Mentor
                        <ArrowUpRight size={20} />
                    </a>

                    <p className="closing-link-note">
                        Continue to Sarthi Academy's official website.
                    </p>

                </motion.div>

                <motion.div
                    className="closing-visual"
                    initial={reduceMotion ? false : {
                        opacity: 0,
                        y: 25
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.8
                    }}
                >

                    <img
                        src="/images/image_11.webp"
                        alt="Illustrative scene of a confident student walking through campus"
                        loading="lazy"
                    />

                </motion.div>

            </div>

        </section>
    );
}