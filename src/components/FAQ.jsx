import { useState } from "react";

import {
    motion,
    AnimatePresence,
    useReducedMotion
} from "motion/react";

import { Plus, Minus } from "lucide-react";

import "./FAQ.css";

const faqs = [
    {
        question:
            "What is Sarthi Academy's purpose, and how is it different from tuition?",

        answer:
            "Tuition primarily supports academic subjects. Sarthi Academy focuses on complementary capabilities such as self-confidence, self-discipline, practical life skills and personal development, helping students prepare for experiences beyond the classroom."
    },
    {
        question:
            "How can practical learning complement academic education?",

        answer:
            "Practical activities give students opportunities to apply knowledge, communicate, collaborate and develop independent thinking. Parents can discuss program schedules and workloads with Sarthi to understand how learning can fit alongside school responsibilities."
    },
    {
        question:
            "How do we know which program is suitable for our child?",

        answer:
            "Consider your child's strengths, interests and areas where they need support. Exploring the available programs and starting a conversation with Sarthi can help you understand which approach may be suitable."
    },
    {
        question:
            "What role do mentors play in my child's development?",

        answer:
            "Mentorship provides opportunities for personal guidance, reflection, goal-setting and exploration of individual strengths. It encourages students to think independently and develop a clearer sense of direction."
    },
    {
        question:
            "How can parents get started with Sarthi Academy?",

        answer:
            "Parents can explore the available development programs and visit Sarthi Academy's official website to learn more and discuss their child's individual needs."
    }
];

export default function FAQ() {

    const [opened, setOpened] = useState(0);
    const reduceMotion = useReducedMotion();

    return (
        <section id="faq" className="faq-section">

            <div className="container-shell faq-layout">

                {/* Left heading */}

                <div className="faq-header">

                    <p className="faq-eyebrow">
                        Parent Questions
                    </p>

                    <h2>
                        Clarity before
                        <span>you begin.</span>
                    </h2>

                    <p className="faq-intro">
                        Thoughtful answers to common questions
                        parents may have before starting a
                        conversation with a mentor.
                    </p>

                </div>

                {/* Right accordion */}

                <div className="faq-list">

                    {faqs.map((faq, index) => {

                        const isOpen = opened === index;

                        return (

                            <div
                                key={index}
                                className={`faq-item ${
                                    isOpen ? "open" : ""
                                }`}
                            >

                                <h3>

                                    <button
                                        className="faq-question"
                                        id={`faq-question-${index}`}
                                        aria-expanded={isOpen}
                                        aria-controls={`faq-answer-${index}`}
                                        onClick={() =>
                                            setOpened(
                                                isOpen ? null : index
                                            )
                                        }
                                    >

                                        <span>{faq.question}</span>

                                        <div className="faq-icon">

                                            {isOpen ? (
                                                <Minus size={19} />
                                            ) : (
                                                <Plus size={19} />
                                            )}

                                        </div>

                                    </button>

                                </h3>

                                <div
                                    id={`faq-answer-${index}`}
                                    aria-labelledby={`faq-question-${index}`}
                                >

                                    <AnimatePresence initial={false}>

                                        {isOpen && (

                                            <motion.div
                                                className="faq-answer-wrapper"
                                                initial={{
                                                    height: 0,
                                                    opacity: 0
                                                }}
                                                animate={{
                                                    height: "auto",
                                                    opacity: 1
                                                }}
                                                exit={{
                                                    height: 0,
                                                    opacity: 0
                                                }}
                                                transition={{
                                                    duration:
                                                        reduceMotion ? 0 : 0.35,
                                                    ease: [0.22, 1, 0.36, 1]
                                                }}
                                            >

                                                <p className="faq-answer">
                                                    {faq.answer}
                                                </p>

                                            </motion.div>

                                        )}

                                    </AnimatePresence>

                                </div>

                            </div>
                        );

                    })}

                </div>

            </div>

        </section>
    );
}