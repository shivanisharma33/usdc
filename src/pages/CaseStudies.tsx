import { TrendingUp } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import { useScrollAnimation, useAnimatedCounter } from "@/hooks/useScrollAnimation";

const caseStudies = [
  {
    title: "AI Startup Scales Globally with Optimized GPU Infrastructure",
    industry: "AI & Machine Learning",
    challenge: "A fast-growing AI startup needed to deploy GPU clusters across 3 continents within 90 days while optimizing for cost and latency.",
    solution: "Using our AI Workload Placement engine, we identified optimal facilities in Dallas, Frankfurt, and Tokyo with the right power density and cooling capacity.",
    results: [
      { metric: "Cost Reduction", value: 40, suffix: "%" },
      { metric: "Deployment Time", value: 60, suffix: " Days" },
      { metric: "Latency Improvement", value: 35, suffix: "%" },
    ],
  },
  {
    title: "Financial Firm Deploys Multi-Region DR Strategy",
    industry: "Financial Services",
    challenge: "A major financial services firm needed to build a compliant, multi-region disaster recovery architecture meeting SEC and FINRA requirements.",
    solution: "Our platform identified SOC 2 and PCI-compliant facilities across 4 geographically diverse regions with optimal network diversity.",
    results: [
      { metric: "Compliance Score", value: 100, suffix: "%" },
      { metric: "RTO Improvement", value: 75, suffix: "%" },
      { metric: "Annual Savings", value: 2, suffix: "M+" },
    ],
  },
  {
    title: "Healthcare Provider Migrates to Hybrid Cloud",
    industry: "Healthcare",
    challenge: "A healthcare network needed HIPAA-compliant facilities to support hybrid cloud migration for 50+ hospital systems.",
    solution: "We mapped compliant facilities with direct cloud on-ramps and redundant connectivity, enabling a phased migration strategy.",
    results: [
      { metric: "Migration Time", value: 6, suffix: " Months" },
      { metric: "Uptime Achieved", value: 99, suffix: ".99%" },
      { metric: "Facilities Evaluated", value: 120, suffix: "+" },
    ],
  },
];

function ResultMetric({ metric, value, suffix, isVisible }: { metric: string; value: number; suffix: string; isVisible: boolean }) {
  const count = useAnimatedCounter(value, 1500, isVisible);
  return (
    <div className="text-center">
      <p className="text-3xl font-bold text-primary">{count}{suffix}</p>
      <p className="text-sm text-muted-foreground mt-1">{metric}</p>
    </div>
  );
}

function CaseStudyCard({ cs, index }: { cs: typeof caseStudies[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <ScrollReveal delay={index * 0.1}>
      <div ref={ref} className="card-premium p-8 md:p-10">
        <span className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
          {cs.industry}
        </span>
        <h3 className="text-2xl font-bold mt-4 mb-4">{cs.title}</h3>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <h4 className="font-semibold mb-2 text-primary">Challenge</h4>
            <p className="text-sm leading-relaxed">{cs.challenge}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-primary">Solution</h4>
            <p className="text-sm leading-relaxed">{cs.solution}</p>
          </div>
        </div>
        <div className="bg-secondary rounded-2xl p-6">
          <h4 className="font-semibold text-center mb-4">Results</h4>
          <div className="grid grid-cols-3 gap-6">
            {cs.results.map((r) => (
              <ResultMetric key={r.metric} {...r} isVisible={isVisible} />
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function CaseStudies() {
  return (
    <div>
      <PageHero title="Case Studies" subtitle="See how leading enterprises use our platform to make smarter infrastructure decisions." />

      <section className="section-padding">
        <div className="container-main space-y-12">
          {caseStudies.map((cs, i) => (
            <CaseStudyCard key={cs.title} cs={cs} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
