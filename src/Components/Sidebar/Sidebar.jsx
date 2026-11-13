/* eslint-disable react/prop-types */
import { useEffect, useRef } from "react";
import { useStore, useThemeStore } from "../../Store/useStore";
import { IoIosSunny } from "react-icons/io";
import { FaMoon } from "react-icons/fa";
import HamIcon from "../Hamburger menu/HamIcon";

const navLinks = ["Home", "About", "Services", "Skills", "Education", "Work", "Contact"];

const Sidebar = ({ activeLink }) => {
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
      <aside id="sidebar" ref={sidebarRef} className={`sidebar ${isOpen ? "is-open" : ""}`} aria-label="Profile and navigation">
        <a href="#home" className="profile-link" onClick={() => navigate("home")}>
          <img src="/images/pp.jpg" alt="" className="profile-photo" width="112" height="112" />
          <span className="profile-name">Pranil Shrestha</span>
        </a>
        <p className="profile-role">Developer <span>based in Nepal</span></p>
        <nav
          aria-label="Main navigation"
          style={{
            "--active-index": Math.max(0, navLinks.findIndex((name) => name.toLowerCase() === activeLink)),
            "--nav-count": navLinks.length,
          }}
        >
          <span className="nav-indicator" aria-hidden="true" />
          {navLinks.map((name) => {
            const id = name.toLowerCase();
            return <a key={id} href={`#${id}`} aria-current={activeLink === id ? "location" : undefined} onClick={() => navigate(id)}><span>{name}</span></a>;
          })}
        </nav>
        <button type="button" className="theme-toggle" onClick={() => setIsDark()} aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}>
          {isDark ? <IoIosSunny size={20} aria-hidden="true" /> : <FaMoon size={15} aria-hidden="true" />}
          <span>{isDark ? "Light mode" : "Dark mode"}</span>
        </button>
      </aside>
    </>
  );
};
export default Sidebar;
