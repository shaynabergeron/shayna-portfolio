import React from "react";
import resume from "../assests/Shayna Bergeron_Resume.pdf";

/**
 * Resume section
 */
export const ResumeSection: React.FC = () => {
  return (
    <section id="resume" className="section section--resume">
      <h2 className="section__title">Resume</h2>
      <p className="section__subtitle">
        Download a copy of my resume or reach out if you&apos;d like more
        details.
      </p>

      <div className="resume__actions">
        <a href={resume} className="btn btn--primary" download>
          Download Resume
        </a>
        <a href="#contact" className="btn btn--outline">
          Contact Me
        </a>
      </div>
    </section>
  );
};
