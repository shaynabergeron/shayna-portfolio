import React, { useEffect, useState } from "react";

/**
 * The Hero section is the first thing visitors see.
 *
 * The `roles` array controls the titles that animate/rotate.
 * Update the text here if your titles change.
 */
const roles = [
  "Software Engineer",
  "Quality Assurance Analyst",
  "UI/UX Designer",
];

export const Hero: React.FC = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    // Rotate through the roles every 2.5 seconds
    const intervalId = window.setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    // Clean up the interval when the component unmounts
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section id="home" className="section section--hero">
      <div className="hero__content">
        <p className="hero__greeting">Hi, I'm</p>
        <h1 className="hero__name">Shayna Bergeron</h1>

        <div className="hero__role-wrapper">
          <span className="hero__static-text">I&apos;m a</span>
          <span
            key={currentRoleIndex}
            className="hero__role hero__role--animate"
          >
            {roles[currentRoleIndex]}
          </span>
        </div>

        <p className="hero__description">
          I build modern, user focused web applications with an emphasis on
          clean design, reliable quality, and intuitive user experiences.
        </p>

        <div className="hero__cta-group">
          <a href="#contact" className="btn btn--primary">
            Contact Me
          </a>
          <a href="#resume" className="btn btn--outline">
            View Resume
          </a>
        </div>
      </div>
    </section>
  );
};
