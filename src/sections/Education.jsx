import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa6";

const education = [
  { title: "Bachelor’s in Information Technology", description: "Currently pursuing a Bachelor’s degree in Information Technology at ISMT College, Butwal." },
  { title: "Plus 2 · Science", description: "Completed Plus 2 in Science at St. Joseph College, Bhalwari." },
  { title: "Secondary education", description: "Completed schooling through Grade 10 at Siddhartha Galaxy Public School, Tilottama-15, Kotihawa." },
];

const Education = () => {
  const [selected, setSelected] = useState(0);
  return (
    <div className="section-content">
      <p className="eyebrow">Education</p>
      <h2 id="education-title">Academic background</h2>
      <div className="education-list">
        {education.map((item, index) => (
          <div className="education-item" key={item.title}>
            <h3><button type="button" id={`education-toggle-${index}`} aria-expanded={selected === index} aria-controls={`education-panel-${index}`} onClick={() => setSelected(selected === index ? null : index)}>
              <span>{item.title}</span>{selected === index ? <FaMinus aria-hidden="true" /> : <FaPlus aria-hidden="true" />}
            </button></h3>
            <div id={`education-panel-${index}`} role="region" aria-labelledby={`education-toggle-${index}`} hidden={selected !== index}><p>{item.description}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Education;
