import React from "react";

/**
 * About section
 */

const skills = [
  { icon: "⚛️", label: "React & TypeScript" },
  { icon: "💻", label: "C# & .Net" },
  { icon: "📦", label: "Amazon Web Services" },
  { icon: "🧪", label: "QA & Test Automation" },
  { icon: "🎨", label: "UI/UX Design" },
  { icon: "🗄️", label: "API & Data Modeling" },
  { icon: "📱", label: "Responsive Layouts" },
  { icon: "♿", label: "Accessibility" },
];
export const About: React.FC = () => {
  return (
    <section id="about" className="section section--about">
      <h2 className="section__title">About Me</h2>
      <p className="section__subtitle">
        A little bit about who I am and how I work.
      </p>

      <div className="about__grid">
        <div className="about__text">
          <p>
            I'm Shayna, a dedicated software professional with experience across
            full‑stack development, quality assurance, and UI/UX design. I enjoy
            solving problems, improving user flows, and collaborating with teams
            to ship features that feel great to use.
          </p>
          <p>
            My work often involves transforming complex requirements into clean,
            maintainable solutions whether that's building new components,
            refining test coverage, or polishing interface designs.
          </p>
          <p>
            Outside of work, I'm usually recharging by playing video games,
            hanging out with my dog Pepper, or catching up on trashy reality TV.
            I’m all about balance: working hard, learning constantly, and having
            fun along the way.
          </p>
        </div>

        <div className="about__skills">
          <h3 className="about__skills-title">Skills</h3>
          <ul className="skills-grid">
            {skills.map((skill) => (
              <li key={skill.label} className="skill-card">
                <span className="skill-card__icon" aria-hidden="true">
                  {skill.icon}
                </span>
                <span className="skill-card__label">{skill.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
