import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import "./App.css";
import Sidebar from "./Components/Sidebar/Sidebar";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Home from "./sections/Home";
import Info from "./sections/Info";
import Services from "./sections/Services";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import { useThemeStore } from "./Store/useStore";

const sections = [
  "home",
  "about",
  "services",
  "skills",
  "education",
  "work",
  "contact",
];

function App() {
  const reduceMotion = useReducedMotion();
  const isDark = useThemeStore((state) => state.isDark);
  const [activeLink, setActiveLink] = useState("home");
  const sectionReveal = {
    initial: import.meta.env.SSR || reduceMotion ? false : { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, amount: 0.1 },
    transition: { duration: reduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
  };

  useEffect(() => {
    const updateActiveSection = () => {
      let active = "home";
      for (const id of sections) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= 160)
          active = id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      )
        active = "contact";
      setActiveLink(active);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="portfolio-shell">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Sidebar activeLink={activeLink} />
        <main id="main" className="main-content" tabIndex={-1}>
          <motion.section
            {...sectionReveal}
            id="home"
            aria-labelledby="hero-title"
          >
            <Home />
          </motion.section>
          <motion.section
            {...sectionReveal}
            id="about"
            aria-labelledby="about-title"
          >
            <About />
          </motion.section>
          <motion.section
            {...sectionReveal}
            id="services"
            aria-labelledby="services-title"
          >
            <Services />
          </motion.section>
          <Info />
          <motion.section
            {...sectionReveal}
            id="skills"
            aria-labelledby="skills-title"
          >
            <Skills />
          </motion.section>
          <motion.section
            {...sectionReveal}
            id="education"
            aria-labelledby="education-title"
          >
            <Education />
          </motion.section>
          <motion.section
            {...sectionReveal}
            id="work"
            aria-labelledby="work-title"
          >
            <Work />
          </motion.section>
          <motion.section
            {...sectionReveal}
            id="contact"
            aria-labelledby="contact-title"
          >
            <Contact />
          </motion.section>
          <footer className="site-footer">
            © {new Date().getFullYear()} Pranil Shrestha
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
