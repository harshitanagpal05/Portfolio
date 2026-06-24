import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const PortfolioSection = ({ id, number, title, items }) => {

  // Alternate background gradients for visual variety
  const bgIndex = parseInt(number, 10) || 1;
  const backgrounds = [
    "linear-gradient(180deg, #0e5563 0%, #126370 50%, #147181 100%)",
    "linear-gradient(180deg, #147181 0%, #0f5f6f 50%, #0e5563 100%)",
    "linear-gradient(180deg, #0b3039 0%, #0e5563 50%, #126370 100%)",
    "linear-gradient(180deg, #126370 0%, #147181 50%, #0f4a54 100%)",
    "linear-gradient(180deg, #0f4a54 0%, #0e5563 50%, #147181 100%)",
  ];

  return (
    <section
      id={id}
      className="min-h-screen flex items-center section-snap relative overflow-hidden py-20"
      style={{ background: backgrounds[(bgIndex - 1) % backgrounds.length] }}
    >
      {/* Large watermark text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-heading font-bold text-white opacity-[0.015] whitespace-nowrap"
          style={{ fontSize: "clamp(6rem, 18vw, 16rem)" }}
        >
          {title}
        </span>
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-end gap-4 mb-4">
            <span className="font-heading text-5xl md:text-6xl font-bold text-white/10">
              {number}
            </span>
            <div>
              <h2
                className="font-heading font-bold text-white tracking-tight"
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  fontStyle: "italic",
                  lineHeight: 1.1,
                }}
              >
                {title.toUpperCase()}
              </h2>
            </div>
          </div>
          <div className="section-divider" />
        </motion.div>

        {/* Project grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {items.map((item, i) => (
            <ProjectCard
              key={item.id}
              item={item}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
