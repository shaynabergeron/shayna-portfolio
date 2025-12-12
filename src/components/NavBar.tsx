import React, { useState } from "react";
import logo from "../assests/sb-logo.jpeg";

interface NavBarProps {
  currentTheme: "light" | "dark";
  onToggleTheme: () => void;
}

/**
 * Simple top navigation bar.
 */
export const NavBar: React.FC<NavBarProps> = ({
  currentTheme,
  onToggleTheme,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ];

  const handleToggleMenu = () => {
    setIsMenuOpen((open) => !open);
  };

  return (
    <header className="navbar">
      <div className="navbar__brand">
        <img src={logo} alt="SB Logo" className="navbar__logo" />
        Shayna Bergeron
      </div>
      <div className="navbar__controls">
        {/* Theme toggle */}
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${
            currentTheme === "dark" ? "light" : "dark"
          } mode`}
        >
          {currentTheme === "dark" ? "☀️" : "🌙"}
        </button>

        {/* Hamburger button (shown on mobile) */}
        <button
          type="button"
          className="navbar__toggle"
          onClick={handleToggleMenu}
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
        >
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
        </button>
      </div>
      <nav
        className={`navbar__links ${isMenuOpen ? "navbar__links--open" : ""}`}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="navbar__link"
            onClick={() => setIsMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
};
