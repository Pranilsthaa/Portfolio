/* eslint-disable react/prop-types */
import { useEffect, useRef } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { useStore, useThemeStore } from "../../Store/useStore";
import { IoIosSunny } from "react-icons/io";
import { FaMoon } from "react-icons/fa";
import HamIcon from "../Hamburger menu/HamIcon";

const navLinks = ["Home", "About", "Services", "Skills", "Education", "Work", "Contact"];

const Sidebar = ({ activeLink }) => {
  const reduceMotion = useReducedMotion();
  const navTransition = { type: "tween", duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] };
  const isDark = useThemeStore((state) => state.isDark);
  const setIsDark = useThemeStore((state) => state.setIsDark);
  const isOpen = useStore((state) => state.isHamIconClicked);
  const setOpen = useStore((state) => state.setisHamIconClicked);
  const sidebarRef = useRef(null);

  useEffect(() => {
    try { localStorage.setItem("theme", isDark ? "dark" : "light"); }
    catch { /* The theme still works when browser storage is unavailable. */ }
  }, [isDark]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleResize = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", handleResize);
    return () => desktop.removeEventListener("change", handleResize);
  }, [setOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sidebarRef.current?.querySelector("a")?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
      if (event.key === "Tab") {
        const controls = [document.getElementById("menu-toggle"), ...sidebarRef.current.querySelectorAll("a, button")];
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, setOpen]);

  const navigate = (id) => {
    if (!isOpen) return;
    setOpen(false);
    const heading = document.querySelector(`#${id} h1, #${id} h2`);
    if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({ preventScroll: true }); }
  };

  return (
    <>
      <HamIcon />
      {isOpen && <div className="menu-backdrop" onClick={() => { setOpen(false); document.getElementById("menu-toggle")?.focus(); }} aria-hidden="true" />}
      <motion.aside layoutRoot layoutScroll id="sidebar" ref={sidebarRef} className={`sidebar ${isOpen ? "is-open" : ""}`} aria-label="Profile and navigation">
        <a href="#home" className="profile-link" onClick={() => navigate("home")}>
          <img src="/images/pp.jpg" alt="" className="profile-photo" width="112" height="112" />
          <span className="profile-name">Pranil Shrestha</span>
        </a>
        <p className="profile-role">Developer <span>based in Nepal</span></p>
        <LayoutGroup id="portfolio-navigation">
          <motion.nav
            aria-label="Main navigation"
            initial={import.meta.env.SSR || reduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
          >
            {navLinks.map((name) => {
              const id = name.toLowerCase();
              const isActive = activeLink === id;
              return (
                <a key={id} href={`#${id}`} aria-current={isActive ? "location" : undefined} onClick={() => navigate(id)}>
                  {isActive && <motion.span className="nav-indicator" layoutId="active-link" initial={false} transition={navTransition} aria-hidden="true" />}
                  <motion.span className="nav-label" initial={false} animate={{ x: isActive && !reduceMotion ? 4 : 0 }} transition={navTransition}>{name}</motion.span>
                  <motion.span className="nav-chevron" initial={false} animate={{ opacity: isActive ? 1 : 0, x: isActive || reduceMotion ? 0 : -4, rotate: 45 }} transition={navTransition} aria-hidden="true" />
                </a>
              );
            })}
          </motion.nav>
        </LayoutGroup>
        <button type="button" className="theme-toggle" onClick={() => setIsDark()} aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}>
          {isDark ? <IoIosSunny size={20} aria-hidden="true" /> : <FaMoon size={15} aria-hidden="true" />}
          <span>{isDark ? "Light mode" : "Dark mode"}</span>
        </button>
      </motion.aside>
    </>
  );
};
export default Sidebar;
