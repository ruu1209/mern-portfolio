import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">

      <div className="about-header">
        <h1>👨‍💻 About Me</h1>
        <p>
          Data Analyst • Power BI Developer • Full Stack Developer
        </p>
      </div>

      <div className="about-card">
        <p>
          I am a Computer Science student at VIT Vellore passionate about
          transforming data into meaningful insights and building modern web
          applications.
        </p>

        <p>
          My interests lie in Data Analytics, Business Intelligence,
          Machine Learning and Full Stack Development.
        </p>

        <p>
          I enjoy working with Power BI, SQL, Python and the MERN Stack
          to solve real-world problems and create impactful solutions.
        </p>
      </div>

      <div className="about-grid">

        <div className="info-card">
          <h2>📊 Data Analytics</h2>
          <p>
            Power BI, SQL, Excel, Dashboard Design,
            Data Visualization and Business Intelligence.
          </p>
        </div>

        <div className="info-card">
          <h2>🤖 AI & ML</h2>
          <p>
            Python, Machine Learning, NLP and AI-based solutions
            for intelligent applications.
          </p>
        </div>

        <div className="info-card">
          <h2>💻 Full Stack Development</h2>
          <p>
            React, Node.js, Express.js and MongoDB for building
            scalable web applications.
          </p>
        </div>

        <div className="info-card">
          <h2>🎯 Career Goal</h2>
          <p>
            Seeking opportunities in Data Analytics, Business Analytics,
            Software Development and AI-driven solutions.
          </p>
        </div>

      </div>

    </div>
  );
};

export default About;