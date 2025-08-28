import React from "react";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-row">
        <div className="brand">Sanya Singh</div>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact" className="btn-link">Contact</a>
        </nav>
      </div>
    </header>
  );
}
