import { FaDatabase, FaLaptopCode, FaGoogle } from "react-icons/fa";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { PiFigmaLogoDuotone } from "react-icons/pi";
import { GoGitBranch } from "react-icons/go";

const services = [
  { title: "Web development", description: "Full-stack applications built with React, Express.js, and PostgreSQL or MySQL.", Icon: FaLaptopCode },
  { title: "Mobile development", description: "Cross-platform mobile applications built with React Native.", Icon: HiOutlineDevicePhoneMobile },
  { title: "UI/UX design", description: "Clear, considered interfaces and prototypes using Figma and Adobe XD.", Icon: PiFigmaLogoDuotone },
  { title: "Search optimization", description: "Technical and on-page improvements to make websites easier to discover.", Icon: FaGoogle },
  { title: "Performance", description: "Application and database improvements focused on speed and reliability.", Icon: FaDatabase },
  { title: "Collaboration", description: "Git and GitHub workflows that keep changes organized and code easy to maintain.", Icon: GoGitBranch },
];

const Services = () => (
  <div className="section-content">
    <p className="eyebrow">Services</p>
    <h2 id="services-title">How I can help</h2>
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
