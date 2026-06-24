import { motion } from "framer-motion";
import { personalInfo } from "../data";

const Footer = () => {
  const currentYear = 2025;

  return (
    <footer
      id="contact"
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0b3039 0%, #071e24 100%)",
      }}
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 py-20">
        {/* CTA section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-teal-300/60 text-sm tracking-[0.2em] uppercase mb-4">
            Let's Work Together
          </p>
          <h2
            className="font-heading font-bold gradient-text mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            Open to internships & collaborations
          </h2>
          <motion.a
            href={`mailto:${personalInfo.socials.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-heading font-semibold text-sm tracking-wide uppercase transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #1a9bb0 0%, #136472 100%)",
              boxShadow: "0 4px 20px rgba(26,155,176,0.3)",
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 8px 30px rgba(26,155,176,0.4)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Get In Touch</span>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </motion.a>
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-white/5 mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs tracking-wide">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {Object.entries(personalInfo.socials)
              .filter(([key]) => key !== "email")
              .map(([name, url]) => (
                <motion.a
                  key={name}
                  href={url}
                  className="text-white/30 text-xs tracking-wide capitalize hover:text-teal-300 transition-colors duration-300"
                  whileHover={{ y: -2 }}
                >
                  {name}
                </motion.a>
              ))}
          </div>

          <motion.button
            className="text-white/20 text-xs tracking-wide hover:text-white/50 transition-colors"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ y: -2 }}
          >
            Back to Top ↑
          </motion.button>
        </div>
      </div>

      {/* Large decorative text at very bottom */}
      <div className="w-full overflow-hidden py-4">
        <motion.p
          className="font-heading font-bold text-white/[0.02] text-center whitespace-nowrap"
          style={{ fontSize: "clamp(3rem, 10vw, 8rem)" }}
          initial={{ x: "100%" }}
          whileInView={{ x: "-100%" }}
          viewport={{ once: true }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        >
          PORTFOLIO • FULL STACK DEVELOPER • AI/ML ENGINEER • OPEN SOURCE • PORTFOLIO • FULL STACK DEVELOPER • AI/ML ENGINEER • OPEN SOURCE •
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
