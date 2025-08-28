import React from "react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <h1>Sanya Singh</h1>
        <p>Computer Science Student · Web Developer · UI/UX Enthusiast</p>
        <div className="cta">
          <a className="btn" href="/Sanya_Singh_Resume.pdf" target="_blank" rel="noreferrer">View Resume</a>
          <a className="btn btn-primary" href="#contact">Contact Me</a>
        </div>
      </div>
    </section>
  );
}
