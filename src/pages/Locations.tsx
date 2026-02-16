import { useState } from "react";
import { MapPin, Filter, Search } from "lucide-react";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const regions = [
  {
    name: "North America",
    cities: ["New York", "Dallas", "Silicon Valley", "Chicago", "Los Angeles", "Atlanta", "Phoenix", "Toronto"],
    facilities: "200+",
    color: "bg-primary",
  },
  {
    name: "Europe",
    cities: ["London", "Frankfurt", "Amsterdam", "Paris", "Dublin", "Stockholm", "Zurich"],
    facilities: "150+",
    color: "bg-primary/80",
  },
  {
    name: "Asia Pacific",
    cities: ["Tokyo", "Singapore", "Sydney", "Mumbai", "Hong Kong", "Seoul"],
    facilities: "100+",
    color: "bg-primary/60",
  },
  {
    name: "Middle East & Africa",
    cities: ["Dubai", "Riyadh", "Johannesburg", "Cape Town"],
    facilities: "50+",
    color: "bg-accent",
  },
];

export default function Locations() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? regions : regions.filter((r) => r.name === filter);

  return (
    <div>
      <PageHero
        title="Explore Global Data Center Locations"
        subtitle="Discover facilities across 120+ cities on six continents. Filter by region, city, or capability."
      />

      <section className="section-padding">
        <div className="container-main">
          {/* Filter Bar */}
          <ScrollReveal>
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {["All", ...regions.map((r) => r.name)].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    filter === f
                      ? "gradient-button !py-2.5 !px-5"
                      : "bg-secondary text-secondary-foreground hover:bg-primary/10"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Region Cards */}
          <div className="space-y-8">
            {filtered.map((region, i) => (
              <ScrollReveal key={region.name} delay={i * 0.1}>
                <div className="card-premium p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-6 h-6 text-primary" />
                      <h3 className="text-2xl font-bold">{region.name}</h3>
                    </div>
                    <span className="text-3xl font-bold text-primary">{region.facilities} Facilities</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {region.cities.map((city) => (
                      <div key={city} className="bg-secondary rounded-xl p-4 text-center">
                        <p className="font-medium text-sm">{city}</p>
                      </div>
                    ))}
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
