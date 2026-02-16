import { Link } from "react-router-dom";
import { BarChart3, Code, Database, ShieldCheck, Search } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const platformSections = [
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Real-time dashboards with customizable widgets for monitoring infrastructure metrics, capacity trends, and cost optimization opportunities across your portfolio." },
  { icon: Search, title: "Intelligence Engine", desc: "Our AI engine processes millions of data points daily to deliver actionable insights on facility performance, market trends, and optimization opportunities." },
  { icon: Code, title: "API Integration", desc: "RESTful APIs and webhooks for seamless integration with your existing infrastructure management tools, ITSM platforms, and custom workflows." },
  { icon: Database, title: "Data Accuracy", desc: "99.7% data accuracy powered by automated verification, field audits, and real-time feeds from facility operators and carrier partners." },
  { icon: ShieldCheck, title: "Security Architecture", desc: "Zero-trust architecture with end-to-end encryption, role-based access controls, SSO integration, and comprehensive audit logging." },
];

export default function Platform() {
  return (
    <div>
      <PageHero
        title="The Intelligence Platform Behind Modern Infrastructure"
        subtitle="A comprehensive platform that transforms raw infrastructure data into strategic business intelligence."
      />

      {/* Dashboard Preview */}
      <section className="section-padding">
        <div className="container-main">
          <ScrollReveal>
            <div className="card-premium p-2 md:p-4 mb-20">
              <div className="bg-secondary rounded-xl p-8 md:p-12">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[{ label: "Active Facilities", val: "523" }, { label: "Data Points", val: "12.4M" }, { label: "Uptime", val: "99.99%" }].map((m) => (
                    <div key={m.label} className="bg-background rounded-xl p-4 text-center shadow-sm">
                      <p className="text-2xl md:text-3xl font-bold text-primary">{m.val}</p>
                      <p className="text-xs text-muted-foreground mt-1">{m.label}</p>
                    </div>
                  ))}
                </div>
                <div className="h-40 bg-background rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-16 h-16 text-primary/20" />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Feature Sections */}
          <div className="space-y-8">
            {platformSections.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1}>
                <div className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                  <div className="flex-1">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                      <s.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                    <p className="leading-relaxed mb-4">{s.desc}</p>
                    <Link to="/contact" className="text-primary font-medium hover:underline">
                      Learn More →
                    </Link>
                  </div>
                  <div className="flex-1 w-full">
                    <div className="bg-secondary rounded-2xl h-48 flex items-center justify-center">
                      <s.icon className="w-12 h-12 text-primary/20" />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
