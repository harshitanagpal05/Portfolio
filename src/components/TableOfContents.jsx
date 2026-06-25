import { motion } from "framer-motion";
import { sections } from "../data";

const TableOfContents = () => {
  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="contents"
      className="min-h-screen flex items-center justify-center section-snap relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0f4a54 0%, #147181 50%, #0e5563 100%)",
      }}
    >
      {/* Large decorative text background */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.02]"
      >
        <span className="font-heading font-bold text-white" style={{ fontSize: "20vw" }}>
          CONTENT
        </span>
      </div>

      <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 py-20">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="font-heading font-bold text-white tracking-tight"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontStyle: "italic",
              textShadow: "0 2px 20px rgba(0,0,0,0.2)",
            }}
          >
            CONTENT
          </h2>
        </motion.div>

        {/* Numbered sections */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 lg:gap-16">
          {sections.map((section, i) => (
            <motion.button
              key={section.id}
              onClick={() => handleClick(section.id)}
              className="group flex flex-col items-center gap-3 cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
            >
              {/* Number */}
              <span
                className="toc-number transition-all duration-300 group-hover:scale-110"
                style={{ WebkitTextFillColor: "white", backgroundImage: "none" }}
              >
                {section.number}
              </span>

              {/* Divider line */}
              <div className="w-8 h-[2px] bg-white/10 group-hover:bg-teal-400/50 group-hover:w-12 transition-all duration-300" />

              {/* Title */}
              <span className="text-white text-xs tracking-[0.15em] uppercase font-body group-hover:text-white/80 transition-colors duration-300">
                {section.title}
              </span>

              {/* Subtitle */}
              <span className="text-white font-semibold text-base tracking-wider font-body group-hover:text-white/40 transition-colors duration-300">
                {section.subtitle}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Decorative dots */}
        <motion.div
          className="flex justify-center gap-2 mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: i === 2 ? "rgba(45,212,191,0.6)" : "rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TableOfContents;
