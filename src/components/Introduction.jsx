import { motion } from "framer-motion";
import { personalInfo } from "../data";
import avatar from "../assets/avatar.png";

const Introduction = () => {
  return (
    <section
      id="introduction"
      className="min-h-screen flex items-center section-snap relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0e5563 0%, #147181 50%, #0f4a54 100%)",
      }}
    >
      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] opacity-10">
        <svg viewBox="0 0 300 300" fill="none">
          <circle cx="300" cy="0" r="200" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <circle cx="300" cy="0" r="150" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <circle cx="300" cy="0" r="100" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        </svg>
      </div>

      <div className="w-full max-w-[1200px] mx-auto px-6 py-20">
        {/* Section header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <svg className="w-5 h-5 text-teal-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
            <span className="text-teal-300/80 text-sm tracking-[0.2em] uppercase font-body">
              About Me
            </span>
          </div>
          <h2
            className="font-heading font-bold text-white tracking-tight"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontStyle: "italic",
              textShadow: "0 2px 20px rgba(0,0,0,0.2)",
              fontFamily: "'Playfair Display', serif",
            }}
          >
            INTRODUCTION
          </h2>
        </motion.div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photo placeholder */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div
              className="relative w-full aspect-[3/4] max-w-[400px] mx-auto rounded-2xl overflow-hidden"
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {/* Avatar photo */}
              <img
                src={avatar}
                alt="Harshita Nagpal"
                className="w-full h-full object-cover"
              />

              {/* Decorative frame corners */}
              <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-teal-400/30 rounded-tl-md" />
              <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-teal-400/30 rounded-tr-md" />
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-teal-400/30 rounded-bl-md" />
              <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-teal-400/30 rounded-br-md" />
            </div>
          </motion.div>

          {/* Bio text */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="space-y-1">
              <p className="text-teal-300/60 text-sm tracking-[0.15em] uppercase">Hello,</p>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-white">
                I'm {personalInfo.name}
              </h3>
            </div>

            <div className="section-divider" />

            <p className="text-white/70 leading-relaxed text-base md:text-lg">
              {personalInfo.bio}
            </p>
            <p className="text-white/50 leading-relaxed text-sm md:text-base">
              {personalInfo.bioExtended}
            </p>

            {/* Quick stats */}
            <div className="flex gap-8 pt-4">
              {[
                { value: "2026", label: "Batch" },
                { value: "7+", label: "Projects Built" },
                { value: "30+", label: "PRs Merged" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <p className="font-heading text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-white/40 text-xs tracking-wide mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-4 pt-4">
              {[
                { name: "GitHub", url: "https://github.com/harshitanagpal05" },
                { name: "Codolio", url: "https://codolio.com/profile/harshitaNagpal" },
                { name: "LeetCode", url: "https://leetcode.com/harshitanagpal" },
                { name: "LinkedIn", url: "#" },
              ].map((social, i) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target={social.url !== "#" ? "_blank" : undefined}
                  rel={social.url !== "#" ? "noopener noreferrer" : undefined}
                  className="glass-card px-4 py-2 text-xs text-white/60 hover:text-white hover:border-teal-400/30 transition-all duration-300"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + i * 0.05 }}
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
