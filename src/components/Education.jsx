import { motion } from "framer-motion";
import { personalInfo } from "../data";

const Education = () => {
  const { education } = personalInfo;

  return (
    <section
      id="education"
      className="min-h-[80vh] flex items-center justify-center section-snap relative overflow-hidden py-20"
      style={{
        background: "linear-gradient(135deg, #0b3039 0%, #0e5563 50%, #147181 100%)",
      }}
    >
      <div className="w-full max-w-[1000px] mx-auto px-6 flex justify-center">
        <motion.div
          className="flex flex-col items-center text-center w-full"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          {/* EDUCATION label */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <svg className="w-5 h-5 text-teal-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
            <span className="text-teal-300/80 text-sm tracking-[0.2em] uppercase font-body">
              Education
            </span>
          </div>

          {/* GLA University heading */}
          <h2
            className="font-heading font-bold text-white tracking-tight mb-8"
            style={{
              fontSize: "clamp(3rem, 8vw, 5.5rem)",
              lineHeight: 1.1,
            }}
          >
            {education.university}
          </h2>

          <div className="section-divider mx-auto mb-10" />

          {/* Degree and Year */}
          <div className="mb-10">
            <p className="text-white/90 text-2xl md:text-3xl font-medium mb-4">{education.degree}</p>
            <p className="text-white/50 text-base tracking-wide">{education.period}</p>
          </div>

          {/* CGPA / SGPA badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="glass-card px-4 py-2 flex items-center gap-2">
              <span className="text-white/50 text-xs tracking-wider uppercase">CGPA</span>
              <span className="text-teal-300 font-heading font-bold text-base">7.98</span>
              <span className="text-white/40 text-xs">/ 10</span>
            </div>
            <div className="glass-card px-4 py-2 flex items-center gap-2">
              <span className="text-white/50 text-xs tracking-wider uppercase">SGPA</span>
              <span className="text-teal-300 font-heading font-bold text-base">8.02</span>
              <span className="text-white/40 text-xs">/ 10</span>
              <span className="text-emerald-400 text-sm">↑</span>
            </div>
          </div>

          {/* Skills developed */}
          <div className="mb-14 w-full">
            <div className="flex flex-wrap justify-center gap-3">
              {["DSA", "OS", "DBMS", "CN", "ML", "Web Development", "System Design"].map(
                (skill, i) => (
                  <motion.span
                    key={skill}
                    className="glass-card px-4 py-2 text-sm text-white/70 hover:text-white transition-colors"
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
          </div>

          {/* Certifications */}
          <div className="w-full">
            <p className="text-white/50 text-xs tracking-[0.2em] uppercase font-body mb-6">Certifications</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: "Machine Learning: Clustering & Retrieval", link: "https://coursera.org/verify/UW6YSDDJ6FKE" },
                { name: "Data Structures", link: "https://coursera.org/verify/A95VPEA2TFVD" },
                { name: "Object-Oriented Data Structures in C++", link: "https://coursera.org/verify/9YXO1BTS15V6" }
              ].map(
                (cert, i) => (
                  <motion.a
                    key={cert.name}
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm rounded-full text-amber-300/90 hover:text-amber-200 border border-amber-400/30 hover:border-amber-400/50 transition-colors flex items-center gap-2"
                    style={{ background: "rgba(251, 191, 36, 0.08)" }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.05 }}
                  >
                    {cert.name}
                    <span className="text-xs opacity-70">↗</span>
                  </motion.a>
                )
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
