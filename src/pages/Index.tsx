import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Globe, Brain, Shield, Zap, BarChart3, MapPin, Leaf, Award, Wifi, Server, Activity, TrendingUp } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { useScrollAnimation, useAnimatedCounter } from "@/hooks/useScrollAnimation";
import ServiceCard from "@/components/ServiceCard";
import LatestNews from "@/components/LatestNews";

const whatWeDoCards = [
  { icon: Globe, title: "Global Data Center Intelligence", desc: "Access comprehensive infrastructure data across 500+ facilities worldwide with real-time monitoring." },
  { icon: Brain, title: "AI-Powered Infrastructure Insights", desc: "Leverage machine learning to optimize placement, predict capacity, and reduce costs." },
  { icon: Shield, title: "Enterprise-Grade Reliability", desc: "99.99% uptime coverage with redundant systems and enterprise security standards." },
];

const features = [
  { icon: Activity, title: "Real-time Infrastructure Data" },
  { icon: Zap, title: "Power & Cooling Analytics" },
  { icon: MapPin, title: "Geographic Capacity Mapping" },
  { icon: Leaf, title: "Sustainability Metrics" },
  { icon: Award, title: "Compliance & Certifications" },
  { icon: Wifi, title: "Carrier Connectivity Data" },
];

const stats = [
  { value: 99.99, label: "Uptime Coverage", suffix: "%" },
  { value: 500, label: "Global Facilities", suffix: "+" },
  { value: 120, label: "Cities Worldwide", suffix: "+" },
  { value: 10, label: "Sq Ft Data Tracked", suffix: "M+ " },
];

const partners = ["Amazon", "Microsoft", "Google", "Oracle", "IBM", "Cisco"];

function PlatformFeatures() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section ref={containerRef} className="py-32 bg-slate-950 overflow-hidden relative">
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-950 to-transparent z-10" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-950 to-transparent z-10" />

      <div className="container-main relative z-20">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Intelligence Layer
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight"
          >
            Engineered for <span className="gradient-text">Scale</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-slate-400 font-light leading-relaxed"
          >
            A comprehensive suite of tools designed to visualize, optimize, and manage global infrastructure with unprecedented precision.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Column 1 - Negative Parallax */}
          <motion.div style={{ y: y1 }} className="flex flex-col gap-8">
            {features.slice(0, 2).map((f, i) => (
              <div key={f.title} className="group relative p-8 rounded-3xl bg-slate-900/50 border border-white/5 hover:border-primary/20 transition-all duration-500 hover:bg-slate-900/80 backdrop-blur-sm overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800/50 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform duration-500">
                    <f.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{f.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">Advanced telemetry and real-time monitoring for mission-critical operations.</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Column 2 - Positive Parallax */}
          <motion.div style={{ y: y2 }} className="flex flex-col gap-8 pt-0 lg:pt-16">
            {features.slice(2, 4).map((f, i) => (
              <div key={f.title} className="group relative p-8 rounded-3xl bg-slate-900/50 border border-white/5 hover:border-primary/20 transition-all duration-500 hover:bg-slate-900/80 backdrop-blur-sm overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800/50 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform duration-500">
                    <f.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{f.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">Geospatial mapping and predictive analytics for optimized deployment.</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Column 3 - Slight Negative Parallax */}
          <motion.div style={{ y: y3 }} className="flex flex-col gap-8 hidden lg:flex">
            {features.slice(4, 6).map((f, i) => (
              <div key={f.title} className="group relative p-8 rounded-3xl bg-slate-900/50 border border-white/5 hover:border-primary/20 transition-all duration-500 hover:bg-slate-900/80 backdrop-blur-sm overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800/50 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform duration-500">
                    <f.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{f.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">Regulatory compliance tracking and automated certification management.</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StatCounter({ value, label, suffix }: { value: number; label: string; suffix: string }) {
  const { ref, isVisible } = useScrollAnimation();
  const count = useAnimatedCounter(value === 99.99 ? 9999 : value, 2000, isVisible);
  const display = value === 99.99 ? (count / 100).toFixed(2) : count;

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
        {display}{suffix}
      </div>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}

export default function Index() {
  return (
    <div>
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden bg-slate-950 interactive-container"
        onMouseMove={(e) => {
          const { clientX, clientY, currentTarget } = e;
          const { left, top, width, height } = currentTarget.getBoundingClientRect();
          const x = ((clientX - left) / width) * 100;
          const y = ((clientY - top) / height) * 100;
          currentTarget.style.setProperty("--mouse-x", `${x}%`);
          currentTarget.style.setProperty("--mouse-y", `${y}%`);
        }}
      >
        <div className="absolute inset-0 z-0 interactive-bg" />

        <div className="absolute inset-0 z-10">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-30 scale-105"
          >
            <source src="https://cdn.pixabay.com/video/2024/05/12/211604_large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/40 to-slate-950" />
        </div>

        <div className="absolute inset-0 bg-grid-white opacity-[0.02] z-[1]" />
        <div className="vignette z-[2]" />
        <div className="grain z-[3]" />

        <div className="container-main relative z-20 py-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="max-w-5xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 bg-white/5 border border-white/10 backdrop-blur-xl rounded-full px-5 py-2 mb-10 glow-border"
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold text-primary tracking-[0.2em] uppercase">Enterprise Infrastructure v2.5</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl lg:text-[11rem] font-black tracking-tighter leading-[0.8] mb-10 text-white select-none">
              {["Intelligent", "Infrastructure"].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40, rotateX: -40 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.2 + i * 0.2,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className={`block ${i === 1 ? "gradient-text text-shadow-premium" : ""}`}
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="block text-3xl md:text-5xl lg:text-6xl font-extralight tracking-tight text-slate-400 mt-4"
              >
                Engineered for the AI Epoch.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed mb-14 font-light border-l-2 border-primary/30 pl-8"
            >
              Global data center intelligence with sub-millisecond precision.
              Discover, analyze, and scale your digital backbone with AI-validated insights.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-8 items-center"
            >
              <Link to="/locations" className="gradient-button text-center text-lg px-12 py-6 min-w-[240px] group relative overflow-hidden backdrop-blur-sm">
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Deploy Network <Zap className="w-5 h-5 group-hover:fill-current transition-all" />
                </span>
                <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
              </Link>

              <Link to="/contact" className="text-white hover:text-primary transition-colors text-lg font-medium flex items-center gap-2 group">
                Request Consultation
                <TrendingUp className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Dynamic Background Element */}
        <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-primary/5 blur-[150px] rounded-full z-0" />

        {/* Scroll Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-6"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.6em] text-white/30 font-bold">Scroll to Explore</span>
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-primary"
            />
          </div>
          <div className="w-[1px] h-24 bg-gradient-to-b from-primary/50 to-transparent" />
        </motion.div>
      </section>

      {/* TRUST STRIP */}
      {/* TRUST STRIP - Infinite Marquee with CSS */}
      <section className="py-12 border-bg-white backdrop-blur-sm overflow-hidden relative">
        <div className="container-main mb-8">
          <p className="text-center text-sm font-medium text-slate-500 uppercase tracking-widest">
            Trusted by Leading Enterprises
          </p>
        </div>

        <div className="relative w-full overflow-hidden">
          {/* First Marquee Layer */}
          <div className="flex w-max animate-marquee">
            {[...partners, ...partners, ...partners, ...partners].map((p, i) => (
              <div key={`m1-${p}-${i}`} className="mx-8 md:mx-16 flex items-center justify-center min-w-[120px]">
                <span className="text-2xl md:text-3xl font-bold text-slate-700 hover:text-white transition-colors duration-300">
                  {p}
                </span>
              </div>
            ))}
          </div>

          {/* Second Marquee Layer (Seamless Loop) - Actually we just need one very long one or the standard CSS duplicate trick. 
              The standard CSS marquee uses 2 copies of the content.
          */}
          <div className="absolute top-0 flex w-max animate-marquee2" aria-hidden="true">
            {[...partners, ...partners, ...partners, ...partners].map((p, i) => (
              <div key={`m2-${p}-${i}`} className="mx-8 md:mx-16 flex items-center justify-center min-w-[120px]">
                <span className="text-2xl md:text-3xl font-bold text-slate-700 hover:text-white transition-colors duration-300">
                  {p}
                </span>
              </div>
            ))}
          </div>

          {/* Gradient Masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10" />
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section-padding bg-slate-950 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="container-main relative z-10">
          <ScrollReveal>
            <div className="text-center mb-24">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-primary font-bold tracking-[0.4em] uppercase text-xs mb-4 block"
              >
                Our Ecosystem
              </motion.span>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6">What We Do</h2>
              <div className="w-24 h-1 bg-primary mx-auto mb-8 rounded-full" />
              <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light">
                Empowering enterprises with intelligent infrastructure decisions through AI-driven data analytics and global connectivity.
              </p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-10">
            {whatWeDoCards.map((card, i) => (
              <ServiceCard
                key={card.title}
                icon={card.icon}
                title={card.title}
                description={card.desc}
                delay={i * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      <PlatformFeatures />

      {/* GLOBAL FOOTPRINT MAP */}
      <section className="section-padding">
        <div className="container-main">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Global Footprint</h2>
              <p className="text-lg max-w-2xl mx-auto">
                Data center intelligence spanning six continents and 120+ cities worldwide.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <div className="card-premium p-8 md:p-12 relative overflow-hidden">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { region: "North America", facilities: "200+", cities: "45" },
                  { region: "Europe", facilities: "150+", cities: "35" },
                  { region: "Asia Pacific", facilities: "100+", cities: "28" },
                  { region: "Middle East & Africa", facilities: "50+", cities: "12" },
                ].map((r) => (
                  <div key={r.region} className="text-center p-6 rounded-2xl bg-secondary">
                    <MapPin className="w-6 h-6 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">{r.region}</h4>
                    <p className="text-2xl font-bold text-primary">{r.facilities}</p>
                    <p className="text-sm text-muted-foreground">{r.cities} Cities</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* STATS */}
      <section className="section-padding section-alt">
        <div className="container-main">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <StatCounter key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>


      {/* LATEST NEWS */}
      <LatestNews />

      {/* CTA */}
      <section className="section-padding relative overflow-hidden">
        <div className="floating-shape w-64 h-64 -top-20 -right-20 animate-pulse-glow" />
        <div className="floating-shape w-48 h-48 -bottom-10 -left-10 animate-pulse-glow" style={{ animationDelay: "2s" }} />
        <div className="container-main relative z-20 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Build with Confidence.<br />
              <span className="gradient-text">Scale Without Limits.</span>
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-10">
              Join leading enterprises using AI-powered infrastructure intelligence to make smarter decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="gradient-button">
                Get Started Today
              </Link>
              <Link to="/platform" className="gradient-button-outline">
                Explore Platform
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
