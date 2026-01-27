import React from "react";

function Portfolio() {
  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <h1>VARSHIKA S</h1>
        <p>Frontend React Developer</p>
        <span className="tagline">
          Building responsive, user-friendly web applications
        </span>
      </header>

      {/* About */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          I am a motivated Frontend Developer with hands-on experience in building
          React-based web applications. I focus on writing clean, reusable code
          and creating smooth user experiences.
        </p>
        <p>
          I enjoy learning modern web technologies and solving real-world
          problems through software development.
        </p>
      </section>

      {/* Skills */}
      <section className="section">
        <h2>Technical Skills</h2>

        <h4>Frontend</h4>
        <ul className="skills">
          <li>React.js</li>
          <li>JavaScript</li>
          <li>HTML</li>
          <li>CSS</li>
        </ul>

        <h4>Tools</h4>
        <ul className="skills">
          <li>Git</li>
          <li>VS Code</li>
          
        </ul>
      </section>

      {/* Projects */}
      <section className="section">
        <h2>Projects</h2>

        <div className="projects">
          <div className="card">
            <h3>Portfolio Website</h3>
            <p>
              A responsive personal portfolio built using React to showcase my
              skills, projects, and contact details.
            </p>
            <p><b>Tech:</b> React, CSS</p>
          </div>

          
        </div>
      </section>

      {/* Contact */}
      <section className="section contact">
        <h2>Contact</h2>
        <p>Email: varshi0606@gmail.com</p>
        <p>GitHub: github.com/varshika06</p>
        <p>LinkedIn: linkedin.com/in/varshika-s</p>
      </section>

      <footer className="footer">
        © 2026 VARSHIKA
      </footer>
    </div>
  );
}

export default Portfolio;
