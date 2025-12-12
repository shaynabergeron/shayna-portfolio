import React from "react";

/**
 * Contact section
 */
const email = "shayna.celine@gmail.com";
const phone = "(504) 460-8270";

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="section section--contact">
      <h2 className="section__title">Contact Me</h2>
      <p className="section__subtitle">
        I'd love to hear about any opportunities, collabs, or questions.
      </p>

      <div className="contact__methods">
        <div className="contact__item">
          <span className="contact__label">Email</span>
          <a href={`mailto:${email}`} className="contact__value">
            {email}
          </a>
        </div>

        <div className="contact__item">
          <span className="contact__label">Phone</span>
          <a href={`tel:${phone}`} className="contact__value">
            {phone}
          </a>
        </div>
        <div className="contact__item">
          <span className="contact__label">LinkedIn</span>
          <a
            href="https://www.linkedin.com/in/shaynabergeron1"
            className="contact__value"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/shaynabergeron1
          </a>
        </div>
      </div>
    </section>
  );
};
