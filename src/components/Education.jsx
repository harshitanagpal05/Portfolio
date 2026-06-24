import { motion } from "framer-motion";
import { personalInfo } from "../data";

const Education = () => {
  const { education } = personalInfo;

  return (
    <section
      id="education"
      className="min-h-[80vh] flex items-center section-snap relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0b3039 0%, #0e5563 50%, #147181 100%)",
      }}
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <svg className="w-5 h-5 text-teal-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
              <span className="text-teal-300/80 text-sm tracking-[0.2em] uppercase font-body">
                Education
              </span>
            </div>

            <h2
              className="font-heading font-bold text-white tracking-tight"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                lineHeight: 1.1,
              }}
            >
              {education.university}
            </h2>

            <div className="section-divider" />

            <div className="space-y-3">
              <p className="text-white/70 text-lg">{education.degree}</p>
              <p className="text-white/40 text-sm tracking-wide">{education.period}</p>
            </div>

            {/* Skills developed */}
            <div className="flex flex-wrap gap-2 pt-4">
              {["DSA", "OS", "DBMS", "CN", "ML", "Web Development", "System Design"].map(
                (skill, i) => (
                  <motion.span
                    key={skill}
                    className="glass-card px-3 py-1.5 text-xs text-white/50 hover:text-white/80 transition-colors"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                  >
                    {skill}
                  </motion.span>
                )
              )}
            </div>
          </motion.div>

          {/* Campus image placeholder */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div
              className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative"
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {/* 3D-style campus illustration placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  {/* Simple building illustration */}
                  <div className="flex items-end justify-center gap-2">
                    <div className="w-12 h-24 bg-teal-700/30 rounded-t-md" />
                    <div className="w-16 h-32 bg-teal-600/30 rounded-t-md relative">
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-teal-400/30" />
                      {/* Windows */}
                      <div className="absolute top-8 left-2 right-2 grid grid-cols-2 gap-1">
                        {[...Array(8)].map((_, i) => (
                          <div key={i} className="w-full h-2 bg-teal-400/15 rounded-sm" />
                        ))}
                      </div>
                    </div>
                    <div className="w-20 h-28 bg-teal-700/25 rounded-t-md relative">
                      <div className="absolute top-6 left-2 right-2 grid grid-cols-3 gap-1">
                        {[...Array(9)].map((_, i) => (
                          <div key={i} className="w-full h-2 bg-teal-400/10 rounded-sm" />
                        ))}
                      </div>
                    </div>
                    <div className="w-10 h-20 bg-teal-700/20 rounded-t-md" />
                  </div>
                  <p className="text-white/20 text-xs tracking-wide">CAMPUS</p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-4 -left-4 glass-card px-4 py-3"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <p className="text-teal-300 font-heading font-bold text-xl">{education.period.split("–")[1]?.trim()}</p>
              <p className="text-white/40 text-[10px] tracking-wider">EXPECTED</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
