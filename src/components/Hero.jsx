import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const phrases = [
  "Ready for Life.",
  "Build Confidence.",
  "Build Discipline.",
  "Find Direction."
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const reduceMotion = useReducedMotion();

  useEffect(() => {

    if (reduceMotion || paused) return;

    const interval = setInterval(() => {

      setCurrentIndex((previous) =>
        (previous + 1) % phrases.length
      );

    }, 3000);

    return () => clearInterval(interval);

  }, [reduceMotion, paused]);

  return (
    <section id="home" className="hero-section">

      <div className="hero-atmosphere" aria-hidden="true" />

      <div className="container-shell hero-layout">

        <div className="hero-content">

          <div className="hero-eyebrow">
            <span />
            Indian Student Mentorship
          </div>

          <div className="hero-heading-wrap">

            <h1
              className="hero-title"
              aria-label="Beyond marks. Ready for life."
            >
              Beyond Marks.

              <span className="hero-rotating-text" aria-hidden="true">

                {reduceMotion ? (
                  <span>Ready for Life.</span>
                ) : (
                  <AnimatePresence mode="wait" initial={false}>

                    <motion.span
                      key={currentIndex}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                    >
                      {phrases[currentIndex]}
                    </motion.span>

                  </AnimatePresence>
                )}

              </span>
            </h1>

            {!reduceMotion && (
              <button
                type="button"
                className="hero-heading-toggle"
                onClick={() => setPaused(!paused)}
                aria-label="Pause headline animation"
                aria-pressed={paused}
                title={
                  paused
                    ? "Click to resume animation"
                    : "Click to pause animation"
                }
              />
            )}

          </div>

          <p className="hero-description">
            Help your child develop confidence, discipline
            and practical skills to thrive beyond the classroom.
          </p>

          <div className="hero-actions">

            <a href="#our-approach" className="hero-primary">
              Explore Our Approach
              <ArrowDown size={17} />
            </a>

            <a
              href="https://sarthi.graphy.com/"
              className="hero-secondary"
            >
              Talk to a Mentor
              <ArrowUpRight size={17} />
            </a>

          </div>

        </div>

        <div className="hero-visual">

          <div className="hero-orbit" aria-hidden="true" />

          <div className="hero-media">

            {reduceMotion ? (
              <img
                src="/images/image_1.webp"
                alt="Illustrative scene of students learning with a mentor"
                fetchPriority="high"
              />
            ) : (
              <video
                src="/videos/sarthi-hero-optimized.mp4"
                poster="/images/image_1.webp"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Illustrative student development montage"
                tabIndex={0}
                title="Click or press Enter to pause or resume"
                onClick={(e) => {
                  const video = e.currentTarget;
                  if (video.paused) video.play().catch(() => { });
                  else video.pause();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.currentTarget.click();
                  }
                }}
              />
            )}

          </div>

        </div>

      </div>

      <div className="hero-watermark" aria-hidden="true">
        SARTHI ACADEMY
      </div>

    </section>
  );
}