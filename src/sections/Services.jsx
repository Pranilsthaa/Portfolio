import { FaDatabase, FaLaptopCode, FaTachometerAlt } from "react-icons/fa";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { PiFigmaLogoDuotone } from "react-icons/pi";
import { GoGitBranch } from "react-icons/go";

const services = [
  { title: "Web development", description: "Full-stack applications built with React, Express.js, and PostgreSQL or MySQL.", Icon: FaLaptopCode },
  { title: "React Native development", description: "Android and iOS apps with local storage, reminders and native Google sign-in.", Icon: HiOutlineDevicePhoneMobile },
  { title: "UI/UX design", description: "Clear, considered interfaces and prototypes using Figma and Adobe XD.", Icon: PiFigmaLogoDuotone },
  { title: "Database design", description: "Relational schema design, SQL queries, and data modeling with PostgreSQL and MySQL.", Icon: FaDatabase },
  { title: "Performance", description: "Application and database improvements focused on speed and reliability.", Icon: FaTachometerAlt },
  { title: "Collaboration", description: "Git and GitHub workflows that keep changes organized and code easy to maintain.", Icon: GoGitBranch },
];

const Services = () => (
  <div className="section-content">
    <p className="eyebrow">Services</p>
    <h2 id="services-title">Web and mobile development services</h2>
    <div className="services-grid">
      {services.map(({ title, description, Icon }) => (
        <article key={title} className="service-card">
          <Icon size={25} aria-hidden="true" />
          <h3>{title}</h3><p>{description}</p>
        </article>
      ))}
    </div>
  </div>
);
export default Services;
