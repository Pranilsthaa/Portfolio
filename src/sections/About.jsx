import { TbWorldWww } from "react-icons/tb";
import { IoPhonePortrait, IoLogoFigma } from "react-icons/io5";
import { FaDatabase } from "react-icons/fa";

const specialties = [
  { title: "Web development", Icon: TbWorldWww },
  { title: "Mobile development", Icon: IoPhonePortrait },
  { title: "UI/UX design", Icon: IoLogoFigma },
  { title: "Database design", Icon: FaDatabase },
];

const About = () => (
  <div className="section-content">
    <p className="eyebrow">About me</p>
    <h2 id="about-title">Practical solutions. Thoughtful details.</h2>
    <div className="prose">
      <p>I’m Pranil Shrestha, a developer working with React, React Native, and Express.js. I build web and mobile applications backed by PostgreSQL and MySQL.</p>
      <p>My work ranges from ERP systems to mobile applications. I care about clear interfaces, maintainable code, and the details that make an application easy to use. Figma, Git, and GitHub are part of my day-to-day toolkit.</p>
    </div>
    <div className="specialty-grid">
      {specialties.map(({ title, Icon }) => (
        <div key={title} className="specialty"><Icon size={24} aria-hidden="true" /><span>{title}</span></div>
      ))}
    </div>
  </div>
);
export default About;
