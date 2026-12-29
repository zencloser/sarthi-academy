import { useEffect, useState } from "react";
import { ArrowUpRight, Moon, Sun, Menu, X } from "lucide-react";

/* Visible navigation links */

const navLinks = [
  { name: "Home", id: "home" },
  { name: "Our Approach", id: "our-approach" },
  { name: "For Parents", id: "for-parents" },
  { name: "Programs", id: "programs" },
];

/* Map website sections to navigation items */

const sectionMap = [
  { id: "home", nav: "home" },
  { id: "our-approach", nav: "our-approach" },
  { id: "life-readiness", nav: "our-approach" },
  { id: "for-parents", nav: "for-parents" },
  { id: "programs", nav: "programs" },
  { id: "growth-journey", nav: "our-approach" },
  { id: "faq", nav: "for-parents" },
  { id: "contact", nav: null },
];

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("sarthi-theme") === "dark"
        ? "dark"
        : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem("sarthi-theme", theme);
    } catch {
      // Theme still works if storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {

    let frame = 0;

    function updateNavigation() {

      setScrolled(window.scrollY > 40);

      const activationPoint = 120;

      let current = "home";
      let closestTop = -Infinity;

      sectionMap.forEach(({ id, nav }) => {

        const section = document.getElementById(id);

        if (!section) return;

        const top = section.getBoundingClientRect().top;

        if (
          top <= activationPoint &&
          top > closestTop
        ) {

          closestTop = top;
          current = nav;

        }

      });

      setActive(current);

    }

    function handleScroll() {

      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(updateNavigation);

    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    updateNavigation();

    return () => {

      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      cancelAnimationFrame(frame);

    };

  }, []);

  return (
    <header
      className={`site-header ${scrolled ? "scrolled" : ""}`}
    >
      <div className="container-shell navbar-layout">

        {/* Brand */}

        <a href="#home" className="navbar-brand">

          <img
            src="/images/sarthi-logo.png"
            alt="Sarthi Academy logo"
          />

          <span>Sarthi Academy</span>

        </a>

        {/* Floating navigation capsule */}

        <nav
          className="glass-nav"
          aria-label="Main navigation"
        >

          {navLinks.map((link) => (

            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${active === link.id ? "active" : ""
                }`}
              aria-current={
                active === link.id ? "location" : undefined
              }
            >

              {link.name}

            </a>

          ))}

        </nav>

        {/* Theme toggle and mentorship button */}

        <div className="navbar-actions">

          <button
            type="button"
            className="theme-toggle"
            onClick={() =>
              setTheme((previous) =>
                previous === "light" ? "dark" : "light"
              )
            }
            aria-label={
              theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
          >
            {theme === "light"
              ? <Moon size={19} />
              : <Sun size={19} />}
          </button>

          <button
            type="button"
            id="mobile-menu-toggle"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <a
            href="https://sarthi.graphy.com/"
            className="mentor-btn"
          >
            Talk to a Mentor
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>

        </div>

      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMenuOpen(false);
            document.getElementById("mobile-menu-toggle")?.focus();
          }
        }}
      >
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => setMenuOpen(false)}
            className={`mobile-nav-link ${active === link.id ? "active" : ""
              }`}
            aria-current={
              active === link.id ? "location" : undefined
            }
          >
            {link.name}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ))}

        <a
          href="https://sarthi.graphy.com/"
          className="mobile-mentor-btn"
          onClick={() => setMenuOpen(false)}
        >
          Talk to a Mentor
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}