import React, { useEffect, useState } from "react";
import { NavBar } from "./components/NavBar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { ResumeSection } from "./components/ResumeSection";
import { Contact } from "./components/Contact";

/**
 * Main application layout
 
 */
const App: React.FC = () => {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  // Apply theme to the <html> element as a data attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="app">
      <NavBar currentTheme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <ResumeSection />
        <Contact />
      </main>
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Shayna Bergeron. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default App;
