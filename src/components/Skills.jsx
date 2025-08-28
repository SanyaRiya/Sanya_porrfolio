import React from "react";

const skills = {
  "Programming": ["C++", "Java", "Python"],
  "Web Development": ["HTML", "CSS", "JavaScript", "React"],
  "Tools & DB": ["Figma", "SQL"],
  "Other": ["DSA", "Team Collaboration", "Time Management"]
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([group, list]) => (
            <div className="card" key={group}>
              <h3>{group}</h3>
              <div className="tags">
                {list.map(s => <span className="tag" key={s}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
