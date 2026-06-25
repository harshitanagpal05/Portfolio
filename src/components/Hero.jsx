import { motion } from "framer-motion";
import { personalInfo } from "../data";
import avatar from "../assets/avatar.png";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden section-snap"
      style={{
        background: `
          radial-gradient(ellipse at 30% 20%, rgba(26, 155, 176, 0.3) 0%, transparent 50%),
          radial-gradient(ellipse at 70% 80%, rgba(14, 85, 99, 0.4) 0%, transparent 50%),
          linear-gradient(180deg, #0e5563 0%, #147181 40%, #1a8a9e 100%)
        `,
      }}
    >
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, rgba(26,155,176,0.6) 0%, transparent 70%)",
          top: "10%",
          left: "5%",
        }}
        animate={{
          y: [0, -30, 0],
          x: [0, 15, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[200px] h-[200px] rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, rgba(232,197,71,0.4) 0%, transparent 70%)",
          bottom: "15%",
          right: "10%",
        }}
        animate={{
          y: [0, 20, 0],
          x: [0, -10, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 flex flex-col items-center">
        {/* PORT _ FOLIO split title */}
        <div className="relative w-full flex items-center justify-center mb-6">
          {/* PORT */}
          <motion.h1
            className="font-heading font-bold text-white leading-none tracking-tight select-none"
            style={{
              fontSize: "clamp(4rem, 12vw, 11rem)",
              textShadow: "0 4px 30px rgba(0,0,0,0.2)",
            }}
            initial={{ x: -120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            PORT
          </motion.h1>

          {/* Avatar */}
          <motion.div
            className="relative mx-[-1rem] z-20 flex-shrink-0"
            initial={{ y: 80, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative flex flex-col items-center">
              {/* Speech bubble */}
              <motion.div
                className="absolute -top-12 left-1/2 -translate-x-1/2 z-30"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2, delay: 0.3, times: [0, 0.2, 0.7, 1] }}
              >
                <div className="relative bg-white text-[#1a1a1a] rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap">
                  Hi! 👋
                  <div
                    className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-0 h-0"
                    style={{
                      borderLeft: "6px solid transparent",
                      borderRight: "6px solid transparent",
                      borderTop: "8px solid white",
                    }}
                  />
                </div>
              </motion.div>

              {/* Avatar with jump */}
              <motion.div
                animate={{ y: [0, -30, 0] }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeInOut" }}
              >
                <div
                  className="relative flex items-end justify-center"
                  style={{
                    width: "clamp(120px, 18vw, 220px)",
                    height: "clamp(180px, 28vw, 340px)",
                  }}
                >
                  <img
                    src={avatar}
                    alt="Harshita Nagpal"
                    className="w-full h-full object-contain drop-shadow-2xl rounded-full"
                    style={{
                      filter: "drop-shadow(0 10px 40px rgba(0,0,0,0.3))",
                    }}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* FOLIO */}
          <motion.h1
            className="font-heading font-bold text-white leading-none tracking-tight select-none"
            style={{
              fontSize: "clamp(4rem, 12vw, 11rem)",
              textShadow: "0 4px 30px rgba(0,0,0,0.2)",
            }}
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            FOLIO
          </motion.h1>
        </div>

        {/* Subtitles — ILLUSTRATOR + GRAPHIC DESIGNER */}
        <div className="w-full flex justify-between items-center max-w-[900px] mt-2 px-4">
          <motion.p
            className="font-heading text-white/70 tracking-[0.3em] uppercase"
            style={{ fontSize: "clamp(0.65rem, 1.5vw, 1rem)" }}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {personalInfo.roles[0]}
          </motion.p>
          <motion.p
            className="font-heading text-white/70 tracking-[0.3em] uppercase"
            style={{ fontSize: "clamp(0.65rem, 1.5vw, 1rem)" }}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {personalInfo.roles[1]}
          </motion.p>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-white/40 text-xs tracking-[0.2em] uppercase font-body">
            Scroll to explore
          </span>
          <motion.div
            className="w-5 h-8 rounded-full border-2 border-white/20 flex items-start justify-center p-1"
            animate={{}}
          >
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-white/60"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
