import React from "react";

const items = [
  "1st Runner-Up: Chase the Code Hackathon, Chandigarh University (2022)",
  "Cloud Computing — NPTEL Elite + Gold (2024)",
  "Multicore Computer Architecture — NPTEL Elite (2023)",
  "UI/UX Design — Coursera (2023)",
  "Introduction to Databases — Coursera (2024)",
  "Introduction to Java — Coding Ninjas (2022)",
  "NLP & Web Scraping — In-house Summer Training (2024)"
];

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <h2>Achievements & Certifications</h2>
        <ul className="list">
          {items.map(x => <li key={x}>{x}</li>)}
        </ul>
      </div>
    </section>
  );
}
