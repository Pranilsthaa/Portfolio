import DreamTeamLinks from "../DreamTeamLinks";
import { github, projects } from "../projects";

const Work = () => (
  <div className="section-content">
    <p className="eyebrow">Selected work</p>
    <h2 id="work-title">Web and React Native projects</h2>
    <p className="section-intro">Explore the source code or <a className="inline-link" href="/react-native/">try the mobile table demo</a>.</p>
    <article className="work-card featured-work">
      <p className="eyebrow">Featured project · React Native · Expo · NestJS · PostgreSQL</p>
      <h3>Dream-Team — Fantasy cricket</h3>
      <p className="work-description">I built Dream-Team around the squad management ideas in Fantasy Premier League. Cricket fans pick a captain for each match, make transfers and compete in private leagues. Tournament organizers set the rules, schedule fixtures and score matches live. They can also record play offline and sync later.</p>
      <DreamTeamLinks />
      <a className="text-link" href="/react-native/#dream-team">How Dream-Team handles scoring and transfers →</a>
    </article>
    <div className="work-grid">
      {projects.map(({ repo, title, stack, description }, index) => (
        <article key={repo} className="work-card">
          <span className="work-number" aria-hidden="true">0{index + 1}</span>
          <p className="eyebrow">{stack}</p>
          <h3>{title}</h3>
          <p className="work-description">{description}</p>
          <a className="text-link" href={`${github}/${repo}`} aria-label={`View ${title} on GitHub`}>
            View on GitHub <span aria-hidden="true">↗</span>
          </a>
        </article>
      ))}
    </div>
    <a className="text-link" href={github}>More projects on GitHub <span aria-hidden="true">↗</span></a>
  </div>
);
export default Work;
