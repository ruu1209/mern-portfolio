import React from "react";
import "./Education.css";

const Education = () => {
  return (
    <div className="education-container">

      <div className="education-header">
        <h1>🎓 Education</h1>
        <p>My academic journey and achievements</p>
      </div>

      <div className="timeline">

        <div className="timeline-card">
          <span className="year">2023 - Present</span>

          <h2>Vellore Institute of Technology</h2>

          <h3>B.Tech Computer Science & Engineering</h3>

          <p>
            Relevant Coursework:
            Data Structures & Algorithms,
            Operating Systems,
            DBMS,
            Computer Networks,
            Machine Learning,
            Artificial Intelligence.
          </p>
        </div>

        <div className="timeline-card">
          <span className="year">2023</span>

          <h2>CBSE Class XII</h2>

          <h3>Senior Secondary Education</h3>

          <p>
            Percentage: <strong>70%</strong>
          </p>
        </div>

        <div className="timeline-card">
          <span className="year">2021</span>

          <h2>CBSE Class X</h2>

          <h3>Secondary Education</h3>

          <p>
            Percentage: <strong>85.8%</strong>
          </p>
        </div>

      </div>

    </div>
  );
};

export default Education;