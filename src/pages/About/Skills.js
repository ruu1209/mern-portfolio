import React from "react";
import "./Skills.css";

const Skills = () => {
  return (
    <div className="skills-container">

      <div className="skills-header">
        <h1>💻 Technical Skills</h1>
        <p>
          Technologies and tools I use for Data Analytics,
          AI and Full Stack Development
        </p>
      </div>

      <div className="skills-grid">

        <div className="skill-card">
          <h2>📊 Data Analytics</h2>
          <div className="skill-tags">
            <span>Power BI</span>
            <span>SQL</span>
            <span>Excel</span>
            <span>Data Visualization</span>
          </div>
        </div>

        <div className="skill-card">
          <h2>🐍 Programming</h2>
          <div className="skill-tags">
            <span>Python</span>
            <span>C++</span>
            <span>Kotlin</span>
            <span>JavaScript</span>
          </div>
        </div>

        <div className="skill-card">
          <h2>🤖 AI & Machine Learning</h2>
          <div className="skill-tags">
            <span>Machine Learning</span>
            <span>NLP</span>
            <span>Artificial Intelligence</span>
            <span>Scikit-Learn</span>
          </div>
        </div>

        <div className="skill-card">
          <h2>🌐 Web Development</h2>
          <div className="skill-tags">
            <span>React.js</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MongoDB</span>
            <span>HTML</span>
            <span>CSS</span>
          </div>
        </div>

        <div className="skill-card">
          <h2>🛠 Tools</h2>
          <div className="skill-tags">
            <span>Git</span>
            <span>GitHub</span>
            <span>Linux</span>
            <span>Figma</span>
            <span>VS Code</span>
          </div>
        </div>

        <div className="skill-card">
          <h2>📚 Core CS</h2>
          <div className="skill-tags">
            <span>DSA</span>
            <span>OOP</span>
            <span>DBMS</span>
            <span>OS</span>
            <span>Computer Networks</span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Skills;