import {
    Camera,
    Globe,
    ArrowUpRight,
    ArrowUp
} from "lucide-react";

import "./Closing.css";

export default function Footer() {

    return (
        <footer className="closing-footer">

            <div className="container-shell">

                <div className="footer-layout">

                    {/* Brand information */}

                    <div className="footer-brand">

                        <a href="#home" className="footer-logo">

                            <img
                                src="/images/sarthi-logo.png"
                                alt=""
                            />

                            <span>Sarthi Academy</span>

                        </a>

                        <p className="footer-tagline">
                            Beyond marks. Ready for life.
                        </p>

                        <p className="footer-description">
                            Helping students build self-confidence,
                            self-discipline and practical abilities
                            for life beyond the classroom.
                        </p>

                    </div>

                    {/* Website navigation */}

                    <div className="footer-column">

                        <h3>Explore</h3>

                        <a href="#home">Home</a>
                        <a href="#our-approach">Our Approach</a>
                        <a href="#for-parents">For Parents</a>
                        <a href="#programs">Programs</a>

                    </div>

                    {/* Parent resources */}

                    <div className="footer-column">

                        <h3>Parent Resources</h3>

                        <a href="#growth-journey">
                            Growth Journey
                        </a>

                        <a href="#faq">
                            Parent Questions
                        </a>

                        <a href="#contact">
                            Talk to a Mentor
                        </a>

                    </div>

                    {/* Official channels */}

                    <div className="footer-column">

                        <h3>Official Channels</h3>

                        <a
                            href="https://sarthi.graphy.com/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Globe size={15} />
                            Official Website
                            <ArrowUpRight size={13} />
                        </a>

                        <a
                            href="https://www.instagram.com/academy_sarthi/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Camera size={15} />
                            Instagram
                            <ArrowUpRight size={13} />
                        </a>

                    </div>

                </div>

                {/* Footer bottom */}

                <div className="footer-bottom">

                    <div>

                        <p>Sarthi Academy · Internship Assessment Concept</p>

                        <p className="footer-disclaimer">
                            Illustrative imagery and video montage;
                            not verified photography of Sarthi Academy
                            students or staff.
                        </p>

                    </div>

                    <a
                        href="#home"
                        className="footer-back-top"
                    >
                        Back to top
                        <ArrowUp size={17} />
                    </a>

                </div>

                {/* Large closing watermark */}

                <div
                    className="footer-watermark"
                    aria-hidden="true"
                >
                    SARTHI ACADEMY
                </div>

            </div>

        </footer>
    );
}