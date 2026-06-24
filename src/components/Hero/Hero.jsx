
import React, { useState } from "react";
import "./Hero.css";
import dashboard from "../../assets/images/dashboard.png";
import logo from "../../assets/images/logo-light-full.png";

function Hero() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <section className={darkMode ? "elstar-hero dark" : "elstar-hero"}>
      <div className="container">
        <nav className="elstar-navbar ">
        <div className="elstar-brand">
          <img src={logo} alt="Elstar Logo" className="elstar-logo" />
        </div>

        <ul className="elstar-menu">
          <li>Features</li>
          <li>Demos</li>
          <li>Components</li>
          <li>Documentation</li>
        </ul>

        <div
          className="elstar-theme"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "🌙" : "☀️"}
        </div>
      </nav>

      <div className="elstar-content">
        <div className="elstar-left">
          <h1>
            Modern admin UI
            <br />
            kit built with React
            <br />
            & Tailwind
          </h1>

          <p>
            Elstar has a complete set of UI components crafted with Tailwind &
            Typescript that fulfilled most of the use case which allows you to
            kickstart any project, saving up thousands of hours!
          </p>

          <div className="elstar-buttons">
            <button className="elstar-preview-btn">Preview</button>
            <button className="elstar-template-btn">
              Get this template
            </button>
          </div>
        </div>

        <div className="elstar-right">
          <img src={dashboard} alt="dashboard" />
        </div>
      </div>
      </div>
    </section>
  );
}

export default Hero;

