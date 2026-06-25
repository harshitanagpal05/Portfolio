import { motion } from "framer-motion";

const ProjectCard = ({ item, index }) => {
  const [color1, color2] = item.colors;

  const CardWrapper = item.link ? "a" : "div";
  const linkProps = item.link
    ? { href: item.link, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <CardWrapper
        {...linkProps}
        className="portfolio-card block"
        style={{ height: "320px" }}
      >
        {/* Gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`,
          }}
        >
          {/* Decorative shapes */}
          <div className="absolute inset-0 opacity-20">
            <div
              className="absolute rounded-full"
              style={{
                width: "60%",
                height: "60%",
                top: "20%",
                left: "20%",
                background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute w-16 h-16 rounded-lg rotate-45 opacity-30"
              style={{
                top: "10%",
                right: "15%",
                background: "rgba(255,255,255,0.1)",
              }}
            />
          </div>
        </div>

        {/* Project number badge */}
        <div className="absolute top-4 left-5 z-10">
          <span
            className="font-heading font-bold text-white/30"
            style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
          >
            {String(item.id).padStart(2, "0")}
          </span>
        </div>

        {/* Content overlay — always visible */}
        <div className="absolute inset-0 z-10 flex flex-col justify-between h-full p-5"
          style={{
            background: "linear-gradient(180deg, transparent 20%, rgba(0,0,0,0.6) 70%, rgba(0,0,0,0.85) 100%)",
          }}
        >
          <div /> {/* Top spacer */}
          <div>
            {/* Title */}
            <h3 className="text-white font-bold text-base leading-tight mb-1">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-white/75 text-xs leading-relaxed line-clamp-2 mb-3">
              {item.description}
            </p>

            {/* Tech stack tags */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {item.tech?.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2 py-0.5 rounded-full bg-white/15 text-white/90 border border-white/10"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Link indicator */}
            {item.link && (
              <div className="text-xs text-white/60 hover:text-white flex items-center gap-1 mt-auto">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
                <span>View on GitHub</span>
              </div>
            )}
          </div>
        </div>

        {/* Shimmer overlay */}
        <div className="absolute inset-0 shimmer pointer-events-none" />
      </CardWrapper>
    </motion.div>
  );
};

export default ProjectCard;
