import React from "react";
import "./Projects.css";

const Projects = () => {
  return (
    <div className="projects-container">

      <h1 className="projects-title">🚀 Projects</h1>

      <div className="projects-grid">

        {/* MERN Portfolio */}

        <div className="project-card">

          <h2>💻 MERN Portfolio Website</h2>

          <p>
            Personal portfolio website built using React.js showcasing
            skills, projects, resume and contact information.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
          </div>

          <div className="project-buttons">
            <a
              href="https://github.com/runjan12"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>

        </div>

        {/* Power BI */}

        <div className="project-card">

          <h2>📊 Power BI Sales Dashboard</h2>

          <p>
            Interactive dashboard for sales analysis,
            KPI tracking and business intelligence using
            Power BI, SQL and Excel.
          </p>

          <div className="tech-stack">
            <span>Power BI</span>
            <span>SQL</span>
            <span>Excel</span>
            <span>DAX</span>
          </div>

          <div className="project-buttons">
            <a
              href="https://github.com/ruu1209/PowerBI-Superstore-Sales-Dashboard"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>

        </div>

        {/* AI Resume Analyzer */}

        <div className="project-card">

          <h2>🤖 AI Resume Analyzer</h2>

          <p>
            NLP based ATS Resume Analysis system that evaluates resumes,
            extracts skills and provides improvement recommendations.
          </p>

          <div className="tech-stack">
            <span>Python</span>
            <span>NLP</span>
            <span>Machine Learning</span>
            <span>Streamlit</span>
          </div>

          <div className="project-buttons">
            <a
              href="https://github.com/ruu1209/AI-Resume-Analyzer"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>

        </div>

        {/* EduSwap */}

        <div className="project-card">

          <h2>📚 EduSwap</h2>

          <p>
            Educational notes sharing platform that allows students
            to upload, search and download study resources.
          </p>

          <div className="tech-stack">
            <span>Flask</span>
            <span>MySQL</span>
            <span>HTML</span>
            <span>CSS</span>
          </div>

          <div className="project-buttons">
            <a
              href="https://github.com/ruu1209/eduswap"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Projects;