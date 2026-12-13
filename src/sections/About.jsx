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
    <h2 id="about-title">From web dashboards to mobile apps</h2>
    <div className="prose">
      <p>I’m Pranil Shrestha. I use React and Next.js for the web, React Native and Expo for mobile apps, and Express.js with PostgreSQL or MySQL for backend development.</p>
      <p>My work on ERP systems and mobile interfaces has made me particularly interested in how people read data on small screens. One example is my React Native table, which keeps row labels visible as you scroll across columns.</p>
    </div>
    <div className="specialty-grid">
      {specialties.map(({ title, Icon }) => (
        <div key={title} className="specialty"><Icon size={24} aria-hidden="true" /><span>{title}</span></div>
      ))}
    </div>
  </div>
);
export default About;
