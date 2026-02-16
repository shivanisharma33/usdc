import { useState } from "react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const categories = ["All", "Infrastructure", "AI & ML", "Sustainability", "Market Analysis"];

const posts = [
  { title: "The Rise of AI-Optimized Data Centers", category: "AI & ML", date: "Feb 10, 2026", featured: true, excerpt: "How artificial intelligence is reshaping data center design, operations, and placement strategies for the next decade." },
  { title: "2026 Data Center Sustainability Report", category: "Sustainability", date: "Feb 5, 2026", excerpt: "Our annual analysis of environmental practices across 500+ global facilities." },
  { title: "Edge Computing: Where to Deploy Next", category: "Infrastructure", date: "Jan 28, 2026", excerpt: "Strategic analysis of emerging edge markets and optimal deployment locations." },
  { title: "Hyperscale Growth Trends in APAC", category: "Market Analysis", date: "Jan 20, 2026", excerpt: "Tracking the rapid expansion of hyperscale facilities across Asia Pacific." },
  { title: "Power Density Requirements for LLM Training", category: "AI & ML", date: "Jan 15, 2026", excerpt: "Understanding the infrastructure demands of large language model training." },
  { title: "Water Usage Efficiency in Modern Data Centers", category: "Sustainability", date: "Jan 8, 2026", excerpt: "How leading facilities are reducing water consumption while maintaining performance." },
];

export default function Blog() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? posts : posts.filter((p) => p.category === filter);

  return (
    <div>
      <PageHero title="Blog & Insights" subtitle="Expert analysis, industry trends, and strategic insights for infrastructure leaders." />

      <section className="section-padding">
        <div className="container-main">
          <ScrollReveal>
            <div className="flex flex-wrap gap-3 mb-12">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    filter === c ? "gradient-button !py-2 !px-4" : "bg-secondary text-secondary-foreground hover:bg-primary/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, i) => (
              <ScrollReveal key={post.title} delay={i * 0.08}>
                <article className={`card-premium overflow-hidden h-full flex flex-col ${post.featured ? "md:col-span-2 lg:col-span-1" : ""}`}>
                  <div className="h-48 bg-secondary flex items-center justify-center">
                    <span className="text-4xl font-bold text-primary/10">USDC</span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">{post.category}</span>
                      <span className="text-xs text-muted-foreground">{post.date}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
                    <p className="text-sm flex-1">{post.excerpt}</p>
                    <button className="text-primary text-sm font-medium mt-4 hover:underline text-left">Read More →</button>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
