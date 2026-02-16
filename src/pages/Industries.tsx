import { Brain, DollarSign, HeartPulse, Landmark, Cloud, Radio } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const industries = [
  { icon: Brain, title: "AI & Machine Learning", desc: "High-density GPU infrastructure placement with optimized power and cooling for AI/ML workloads. Find facilities purpose-built for training and inference." },
  { icon: DollarSign, title: "Financial Services", desc: "Ultra-low latency facilities near major exchanges with the highest compliance and security standards for fintech and trading operations." },
  { icon: HeartPulse, title: "Healthcare", desc: "HIPAA-compliant facilities with redundant connectivity and robust disaster recovery for electronic health records and telemedicine." },
  { icon: Landmark, title: "Government", desc: "FedRAMP authorized and ITAR-compliant facilities for federal, state, and local government agencies with classified data handling capabilities." },
  { icon: Cloud, title: "Cloud Providers", desc: "Strategic locations for cloud regions and availability zones with massive power capacity and carrier-neutral connectivity." },
  { icon: Radio, title: "Telecom", desc: "Edge and core network facility intelligence for telecom operators, with carrier density data and interconnection mapping." },
];

export default function Industries() {
  return (
    <div>
      <PageHero
        title="Industries We Serve"
        subtitle="Tailored data center intelligence for the sectors that demand the highest standards of performance, security, and reliability."
      />

      <section className="section-padding">
        <div className="container-main">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.title} delay={i * 0.1}>
                <div className="card-premium p-8 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <ind.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{ind.title}</h3>
                  <p className="leading-relaxed">{ind.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
