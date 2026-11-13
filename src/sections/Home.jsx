import { GoArrowRight, GoDownload } from "react-icons/go";

function Home() {
  return (
    <div className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Web & mobile developer · Nepal</p>
        <h1 id="hero-title">Hi, I’m<br /><span>Pranil.</span></h1>
        <p className="hero-description">I build thoughtful web and mobile applications, with a focus on clean interfaces and reliable performance.</p>
        <div className="hero-actions">
          <a href="#work" className="button button-primary">Explore my work <GoArrowRight aria-hidden="true" /></a>
          <a href="/myCV%20(updated).pdf" download className="button button-secondary">Download CV <GoDownload aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hero-portrait">
        <img src="/images/pp_png.png" alt="Pranil Shrestha" width="385" height="800" />
      </div>
    </div>
  );
}
export default Home;
