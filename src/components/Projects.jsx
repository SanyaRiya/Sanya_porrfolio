import React from "react";

const projects = [
  {
    title: "TripUnite (2024)",
    desc: "Travel website for solo travellers; user-friendly navigation. Built with HTML, CSS, JS.",
    link: "https://github.com/SanyaRiya" // TODO: put repo/demo link
  },
  {
    title: "Currency Converter (2023)",
    desc: "Real-time conversion using an exchange-rate API. Responsive UI.",
    link: "https://github.com/SanyaRiya"
  },
  {
    title: "MentHelp Web App (2023)",
    desc: "Mental health platform UI/UX in Figma; responsive front-end.",
    link: "https://github.com/SanyaRiya"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projects</h2>
        <div className="cards-3">
          {projects.map(p => (
            <article className="card project" key={p.title}>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
              <div className="project-actions">
                <a className="btn btn-sm" href={p.link} target="_blank">GitHub</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
