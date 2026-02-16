import { Users, Target, Lightbulb, ShieldCheck, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const timeline = [
  { year: "2020", title: "Founded", desc: "Started with a vision to democratize data center intelligence." },
  { year: "2021", title: "AI Engine Launch", desc: "Deployed first AI-powered infrastructure analysis platform." },
  { year: "2022", title: "Global Expansion", desc: "Expanded coverage to 80+ cities across 4 continents." },
  { year: "2023", title: "Enterprise Platform", desc: "Launched enterprise-grade analytics and API integrations." },
  { year: "2024", title: "500+ Facilities", desc: "Reached milestone of tracking 500+ global data centers." },
];

const leaders = [
  { name: "Sarah Chen", role: "CEO & Co-Founder", desc: "20+ years in cloud infrastructure and enterprise technology." },
  { name: "Michael Torres", role: "CTO", desc: "Former VP Engineering at a leading cloud provider." },
  { name: "Emily Richards", role: "VP of Data Science", desc: "PhD in AI/ML with focus on infrastructure optimization." },
  { name: "David Kim", role: "VP of Business Development", desc: "15+ years building enterprise partnerships." },
];

export default function About() {
  return (
    <div>
      <PageHero
        title="Powering the Future of Digital Infrastructure"
        subtitle="We're on a mission to make data center intelligence accessible, actionable, and AI-driven for enterprises worldwide."
      />

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-main">
          <div className="grid md:grid-cols-2 gap-12">
            <ScrollReveal>
              <div className="card-premium p-8">
                <Target className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="leading-relaxed">
                  To empower enterprises with the most comprehensive, AI-driven data center intelligence platform, enabling informed decisions about infrastructure placement, optimization, and scaling.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="card-premium p-8">
                <Lightbulb className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="leading-relaxed">
                  A world where every infrastructure decision is backed by real-time data, AI insights, and predictive analytics—making digital infrastructure smarter, greener, and more efficient.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding section-alt">
        <div className="container-main">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership Team</h2>
              <p className="text-lg max-w-2xl mx-auto">Industry veterans driving innovation in infrastructure intelligence.</p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leaders.map((l, i) => (
              <ScrollReveal key={l.name} delay={i * 0.1}>
                <div className="card-premium p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">{l.name}</h3>
                  <p className="text-primary text-sm font-medium mb-2">{l.role}</p>
                  <p className="text-sm">{l.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-main">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Innovation Timeline</h2>
          </ScrollReveal>
          <div className="max-w-2xl mx-auto space-y-8">
            {timeline.map((t, i) => (
              <ScrollReveal key={t.year} delay={i * 0.1}>
                <div className="flex gap-6 items-start">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    {i < timeline.length - 1 && <div className="w-px h-12 bg-border mt-2" />}
                  </div>
                  <div className="pb-4">
                    <span className="text-primary font-bold">{t.year}</span>
                    <h3 className="text-lg font-semibold">{t.title}</h3>
                    <p className="text-sm">{t.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="section-padding section-alt">
        <div className="container-main text-center">
          <ScrollReveal>
            <ShieldCheck className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Security & Compliance</h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Enterprise-grade security with SOC 2 Type II, ISO 27001, and GDPR compliance. Your data is protected by industry-leading standards.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["SOC 2 Type II", "ISO 27001", "GDPR", "HIPAA Ready"].map((badge) => (
                <span key={badge} className="bg-primary/10 text-primary font-medium text-sm px-4 py-2 rounded-full">
                  {badge}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
