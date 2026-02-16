import { useState } from "react";
import { Server, Map, Brain, Cpu, ShieldCheck, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const solutions = [
  { icon: Server, title: "Colocation Intelligence", desc: "Find the perfect colocation facility with AI-powered matching based on power, connectivity, compliance, and cost requirements.", details: "Our platform analyzes thousands of data points across 500+ facilities to recommend optimal colocation options. Filter by power density, cooling efficiency, network carriers, and compliance certifications to find your ideal match." },
  { icon: Map, title: "Hyperscale Mapping", desc: "Comprehensive mapping of hyperscale facilities with capacity tracking, expansion plans, and availability data.", details: "Track real-time capacity across major hyperscale providers. Get alerts on new facility announcements, expansion plans, and availability changes. Perfect for enterprises planning large-scale deployments." },
  { icon: Brain, title: "AI Workload Placement", desc: "Optimize GPU and AI workload placement with predictive analytics for power, cooling, and network performance.", details: "Our ML models analyze your workload requirements—compute density, power needs, latency targets—and recommend the best facilities. Reduce costs by up to 40% with intelligent placement." },
  { icon: Cpu, title: "Edge Deployment Insights", desc: "Plan edge deployments with location intelligence, latency mapping, and connectivity analysis.", details: "Identify optimal edge locations based on end-user proximity, carrier availability, and local infrastructure quality. Our edge intelligence covers 120+ cities globally." },
  { icon: ShieldCheck, title: "Disaster Recovery Planning", desc: "Build resilient DR strategies with geographic risk analysis, facility redundancy data, and failover recommendations.", details: "Analyze natural disaster risks, power grid reliability, and network diversity across regions. Build multi-site DR architectures with confidence using our risk scoring models." },
  { icon: Leaf, title: "Sustainability Optimization", desc: "Track and optimize your infrastructure's environmental impact with carbon analytics and renewable energy data.", details: "Monitor PUE ratings, renewable energy usage, water consumption, and carbon emissions across your infrastructure footprint. Meet sustainability goals with data-driven optimization." },
];

export default function Solutions() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div>
      <PageHero
        title="Enterprise Infrastructure Solutions"
        subtitle="AI-powered solutions for every infrastructure challenge. From colocation to sustainability, we've got you covered."
      />

      <section className="section-padding">
        <div className="container-main">
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1}>
                <div
                  className="card-premium p-8 cursor-pointer"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <s.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                      <p className="leading-relaxed">{s.desc}</p>
                      <AnimatePresence>
                        {expanded === i && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="mt-4 text-sm leading-relaxed border-t pt-4">
                              {s.details}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <button className="text-primary text-sm font-medium mt-3 hover:underline">
                        {expanded === i ? "Show Less" : "Learn More →"}
                      </button>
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
