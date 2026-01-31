import React, { useState, useEffect } from "react";
import "./Portfolio.css";
import profileImg from "../assets/profile.jpg";

function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">VARSHIKA S</div>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>

            {/* DARK / LIGHT TOGGLE */}
            <button
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              title="Toggle Theme"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero">
        {/* PROFILE IMAGE ABOVE NAME */}
        <div className="hero-profile">
          <img
            src={profileImg}
            alt="Varshika Profile"
            className="hero-profile-img"
          />
        </div>

        <h1>VARSHIKA S</h1>
        <p>React Developer | MERN Stack Learner</p>
      </header>

      {/* MAIN */}
      <main className="main">
        {/* ABOUT */}
        <section id="about">
          <h2>About Me</h2>
          <p>
            I am a passionate React developer with a strong interest in building
            clean, responsive, and user-friendly web applications.
          </p>
          <p>
            Currently learning the MERN stack and improving my skills by working
            on real-world projects.
          </p>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <h2>Skills</h2>
          <div className="skills">
            <span>React</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>Git & GitHub</span>
            <span>Node.js (Basic)</span>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <h2>Projects</h2>
          <div className="projects">
            <div className="card">
              <strong>Portfolio Website</strong>
              <p>Personal portfolio built using React.</p>
            </div>

            <div className="card">
              <strong>News Application</strong>
              <p>React-based news app using public API.</p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <h2>Contact</h2>
          <p>📧 Email: varshi0606@gmail.com</p>
          <p>📞 Phone: 9043212919</p>
          <p>
            💻 GitHub:{" "}
            <a
              href="https://github.com/varshika0606"
              target="_blank"
              rel="noreferrer"
            >
              github.com/varshika0606
            </a>
          </p>
          <p>
            🔗 LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/varshika-s-30b154323/"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/varshika-s
            </a>
          </p>
        </section>
      </main>
    </>
  );
}

export default Portfolio;
