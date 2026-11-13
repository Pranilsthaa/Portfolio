import { useEffect, useState } from "react";
import "./App.css";
import { useThemeStore } from "./Store/useStore";
import Sidebar from "./Components/Sidebar/Sidebar";
import About from "./sections/About";
import Home from "./sections/Home";
import Services from "./sections/Services";
import Skills from "./sections/Skills";
import Info from "./sections/Info";
import Education from "./sections/Education";
import Work from "./sections/Work";
import Contact from "./sections/Contact";

const sections = ["home", "about", "services", "skills", "education", "work", "contact"];

function App() {
  const isDark = useThemeStore((state) => state.isDark);
  const [activeLink, setActiveLink] = useState("home");

  useEffect(() => {
    const updateActiveSection = () => {
      let active = "home";
      for (const id of sections) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= 160) active = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = "contact";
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
        <a className="skip-link" href="#main">Skip to content</a>
        <Sidebar activeLink={activeLink} />
        <main id="main" className="main-content" tabIndex={-1}>
          <section id="home" aria-labelledby="hero-title"><Home /></section>
          <section id="about" aria-labelledby="about-title"><About /></section>
          <section id="services" aria-labelledby="services-title"><Services /></section>
          <Info />
          <section id="skills" aria-labelledby="skills-title"><Skills /></section>
          <section id="education" aria-labelledby="education-title"><Education /></section>
          <section id="work" aria-labelledby="work-title"><Work /></section>
          <section id="contact" aria-labelledby="contact-title"><Contact /></section>
          <footer className="site-footer">© {new Date().getFullYear()} Pranil Shrestha</footer>
        </main>
      </div>
    </div>
  );
}

export default App;
