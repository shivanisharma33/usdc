import { FileText, TrendingUp, Download, Mail } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const resources = [
  { category: "Whitepapers", items: ["The Future of AI-Driven Data Centers", "Sustainability in Modern Infrastructure", "Edge Computing: A Location Strategy Guide"] },
  { category: "Infrastructure Reports", items: ["2025 Global Data Center Market Report", "North America Capacity Trends", "European Data Center Landscape Analysis"] },
  { category: "Market Trends", items: ["AI Workload Placement Trends", "Hyperscale Expansion Tracker", "Renewable Energy in Data Centers"] },
];

export default function Resources() {
  return (
    <div>
      <PageHero
        title="Resources & Insights"
        subtitle="Stay informed with industry-leading research, reports, and analysis on data center infrastructure."
      />

      <section className="section-padding">
        <div className="container-main">
          {resources.map((cat, ci) => (
            <ScrollReveal key={cat.category} delay={ci * 0.1}>
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-6">{cat.category}</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {cat.items.map((item) => (
                    <div key={item} className="card-premium p-6">
                      <FileText className="w-8 h-8 text-primary mb-4" />
                      <h3 className="font-semibold mb-2">{item}</h3>
                      <p className="text-sm mb-4">Comprehensive analysis with actionable insights for enterprise decision-makers.</p>
                      <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                        <Download className="w-4 h-4" /> Download PDF
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}

          {/* Newsletter */}
          <ScrollReveal>
            <div className="card-premium p-8 md:p-12 text-center section-alt mt-12">
              <Mail className="w-10 h-10 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Stay Updated</h2>
              <p className="max-w-md mx-auto mb-6">Get the latest infrastructure insights delivered to your inbox monthly.</p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-xl border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button className="gradient-button !py-3">Subscribe</button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
