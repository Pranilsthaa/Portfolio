const skillGroups = [
  { title: "Frontend & mobile", skills: ["React Native", "React", "Framer Motion"] },
  { title: "Backend & data", skills: ["Express.js", "NestJS", "Supabase", "PostgreSQL", "MySQL"] },
  { title: "Design & workflow", skills: ["UI/UX", "Figma", "Git", "GitHub"] },
];

function Skills() {
  return (
    <div className="section-content">
      <p className="eyebrow">Skills</p>
      <h2 id="skills-title">Tools I work with</h2>
      <p className="section-intro">My focus is end-to-end application development: responsive interfaces, well-structured APIs, and reliable data.</p>
      <div className="skills-list">
        {skillGroups.map(({ title, skills }) => (
          <div key={title} className="skill-group"><h3>{title}</h3><ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>
        ))}
      </div>
    </div>
  );
}
export default Skills;
