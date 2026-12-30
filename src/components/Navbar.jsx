import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks, site } from "../data/site";

function isActive(to, pathname, hash) {
  if (to === "/resume") return pathname === "/resume";
  if (to === "/services") return pathname === "/services";
  if (!to.startsWith("/#")) return pathname === to;

  const targetHash = to.slice(1);
  if (pathname !== "/") return false;
  if (targetHash === "#home") return !hash || hash === "#home";
  return hash === targetHash;
}

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(() =>
    hash?.startsWith("#") ? hash.slice(1) : "home"
  );

  // Navbar background on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Detect active section while scrolling up and down
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = [
      "home",
      "about",
      "skills",
      "experience",
      "projects",
      "contact",
    ];

    let frameId = null;

    const updateActiveSection = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }

      frameId = requestAnimationFrame(() => {
        const scrollPosition = window.scrollY;
        const viewportHeight = window.innerHeight;
        const documentHeight =
          document.documentElement.scrollHeight;

        // Activate last section when reaching page bottom
        if (
          scrollPosition + viewportHeight >=
          documentHeight - 5
        ) {
          setActiveSection("contact");
          return;
        }

        const marker = 120;
        let currentSection = "home";

        sectionIds.forEach((id) => {
          const section = document.getElementById(id);

          if (!section) return;

          const sectionTop =
            section.getBoundingClientRect().top;

          if (sectionTop <= marker) {
            currentSection = id;
          }
        });

        setActiveSection(currentSection);
      });
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }

      window.removeEventListener(
        "scroll",
        updateActiveSection
      );

      window.removeEventListener(
        "resize",
        updateActiveSection
      );
    };
  }, [pathname]);

  // Update active section on direct navigation
  useEffect(() => {
    if (pathname === "/" && hash) {
      setActiveSection(hash.slice(1));
    }
  }, [pathname, hash]);

  // Close mobile menu using Escape
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header id="hd" className={scrolled ? "s" : ""}>
      <div className="wrap nav">
        <Link
          to="/#home"
          className="brand"
          onClick={() => setOpen(false)}
        >
          {site.brand}
          <span style={{ color: "var(--lav)" }}>
            {site.brandSuffix}
          </span>
        </Link>

        <nav
          className={`links${open ? " o" : ""}`}
          id="lk"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const active =
              pathname === "/" && link.to.startsWith("/#")
                ? activeSection === link.to.slice(2)
                : isActive(link.to, pathname, hash);

            return (
              <Link
                key={link.to}
                to={link.to}
                className={`${link.mobileOnly ? "m" : ""}${
                  active ? " act" : ""
                }`.trim()}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  if (link.to.startsWith("/#")) {
                    setActiveSection(link.to.slice(2));
                  }

                  setOpen(false);
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="rt">
          <Link className="btn p navcta" to="/#contact">
            Contact ↗
          </Link>

          <button
            className={`burger${open ? " o" : ""}`}
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <i />
            <i />
          </button>
        </div>
      </div>
    </header>
  );
}
