import React from "react";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            Dedicated fourth-year Computer Science Engineering student with strong
            expertise in web development and UI/UX design. Proficient in building
            responsive web applications and designing user-centric interfaces.
            Committed to continuous learning and impactful project contributions.
          </p>

          <div className="info-cards">
            <div className="card"><strong>Education:</strong> B.Tech CSE (Chandigarh University)</div>
            <div className="card"><strong>Email:</strong> <a href="mailto:singriya9473@gmail.com">singriya9473@gmail.com</a></div>
            <div className="card"><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/sanya-singh-7ab89b27b" target="_blank">sanya-singh</a></div>
            <div className="card"><strong>GitHub:</strong> <a href="https://github.com/SanyaRiya" target="_blank">SanyaRiya</a></div>
            <div className="card"><strong>LeetCode:</strong> <a href="https://leetcode.com/u/Sanya17/" target="_blank">Sanya17</a></div>
          </div>
        </div>

        <div className="about-photo">
          <img src="/me-photo.jpg" alt="Sanya Singh" />
        </div>
      </div>
    </section>
  );
}
