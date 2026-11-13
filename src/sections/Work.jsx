const work = [
  { title: "ERP systems", category: "Web applications", description: "Experience developing ERP systems, with attention to clear interfaces and application performance." },
  { title: "Mobile applications", category: "React Native", description: "Cross-platform application development with a focus on usability and a consistent mobile experience." },
];

const Work = () => (
  <div className="section-content">
    <p className="eyebrow">Work</p>
    <h2 id="work-title">Development experience</h2>
    <p className="section-intro">A snapshot of the kinds of applications I’ve worked on.</p>
    <div className="work-grid">
      {work.map((item, index) => (
        <article key={item.title} className="work-card">
          <span className="work-number" aria-hidden="true">0{index + 1}</span>
          <p className="eyebrow">{item.category}</p><h3>{item.title}</h3><p>{item.description}</p>
        </article>
      ))}
    </div>
    <a className="text-link" href="#contact">Get in touch to discuss my work <span aria-hidden="true">↗</span></a>
  </div>
);
export default Work;
