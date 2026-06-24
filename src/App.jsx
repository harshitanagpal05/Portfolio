import { useState } from "react";
import Hero from "./components/Hero";
import Introduction from "./components/Introduction";
import TableOfContents from "./components/TableOfContents";
import PortfolioSection from "./components/PortfolioSection";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Intro from "./components/Intro";
import { portfolioItems, sections } from "./data";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="relative">
      {/* Intro Animation */}
      {showIntro && <Intro onComplete={() => setShowIntro(false)} />}

      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Sections */}
      <Hero />
      <Introduction />
      <TableOfContents />

      {sections.map((section) => (
        <PortfolioSection
          key={section.id}
          id={section.id}
          number={section.number}
          title={section.title}
          items={portfolioItems[section.id] || []}
        />
      ))}

      <Education />
      <Footer />
    </div>
  );
}

export default App;
