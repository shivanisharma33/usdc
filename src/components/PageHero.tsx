import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface Props {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
  centered?: boolean;
  videoSrc?: string;
}

export default function PageHero({
  title,
  subtitle,
  children,
  className = "",
  centered = true,
  videoSrc = "https://cdn.pixabay.com/video/2023/10/20/185805-876356616_large.mp4"
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      ref={containerRef}
      onMouseMove={(e) => {
        const { clientX, clientY, currentTarget } = e;
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        const x = ((clientX - left) / width) * 100;
        const y = ((clientY - top) / height) * 100;
        currentTarget.style.setProperty("--mouse-x", `${x}%`);
        currentTarget.style.setProperty("--mouse-y", `${y}%`);
      }}
      className={`relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-slate-950 interactive-container ${className}`}
    >
      <div className="absolute inset-0 z-0 interactive-bg opacity-50" />

      {/* Premium Video Background with Parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-slate-950/80 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950 z-10" />

        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-110 opacity-40"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </motion.div>

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-grid-white z-[1] opacity-20" />
      <div className="vignette z-[2]" />
      <div className="grain z-[3]" />

      <div className={`container-main relative z-20 w-full ${centered ? "text-center" : ""}`}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          style={{ opacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block px-5 py-2 mb-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-primary text-xs font-bold tracking-[0.3em] uppercase glow-border"
          >
            Digital Core Intelligence
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-black tracking-tighter leading-[0.9] mb-10 text-white select-none">
            {title.split(" ").map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30, rotateX: -30 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.3 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className={`inline-block mr-4 last:mr-0 ${word.toLowerCase() === "infrastructure" ||
                    word.toLowerCase() === "intelligence" ||
                    i % 3 === 2 ? "gradient-text text-shadow-premium" : ""
                  }`}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {subtitle && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="relative inline-block"
            >
              <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light backdrop-blur-sm px-6">
                {subtitle}
              </p>
            </motion.div>
          )}

          {children && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-14"
            >
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Dynamic Glow Elements */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow z-[2]" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] animate-pulse-slow delay-1000 z-[2]" />

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}
