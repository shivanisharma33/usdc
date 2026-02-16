import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const newsItems = [
    {
        id: 1,
        date: "Mars 12, 2024",
        category: "Infrastructure",
        title: "Expanding Our Global Footprint: New Data Center in Tokyo",
        excerpt: "We are proud to announce the opening of our newest hyper-scale facility in Japan, catering to the growing demand for AI compute in the Asia-Pacific region.",
        image: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?w=800&q=80"
    },
    {
        id: 2,
        date: "Feb 28, 2024",
        category: "AI Technology",
        title: "Introducing Aether-Core v3.0: Predictive Maintenance at Scale",
        excerpt: "Our latest software update leverages advanced machine learning models to predict hardware failures before they occur, ensuring 99.999% uptime.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80"
    },
    {
        id: 3,
        date: "Feb 15, 2024",
        category: "Sustainability",
        title: "Achieving Carbon Neutrality Across All European Facilities",
        excerpt: "Through strategic partnerships with renewable energy providers, all our data centers in Europe are now running on 100% green energy.",
        image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80"
    }
];

export default function LatestNews() {
    const [hoveredId, setHoveredId] = useState<number | null>(newsItems[0].id);

    return (
        <section className="py-32 bg-slate-950 relative overflow-hidden">

            {/* Dynamic Background Image Layer */}
            <div className="absolute inset-0 z-0 transition-opacity duration-700 ease-in-out opacity-20">
                <AnimatePresence mode="wait">
                    {newsItems.map((item) => (
                        item.id === hoveredId && (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.7 }}
                                className="absolute inset-0"
                            >
                                <div className="absolute inset-0 bg-slate-950/80 z-10" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent z-10" />
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale" />
                            </motion.div>
                        )
                    ))}
                </AnimatePresence>
            </div>

            <div className="container-main relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
                    <div className="max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block"
                        >
                            Newsroom
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-black text-white tracking-tighter"
                        >
                            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-600">Updates</span>
                        </motion.h2>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Link to="/blog" className="group flex items-center gap-2 text-white hover:text-primary transition-colors px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 backdrop-blur-sm bg-slate-900/50">
                            <span className="text-sm font-semibold uppercase tracking-wider">View All News</span>
                            <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                </div>

                <div className="grid lg:grid-cols-5 gap-12">
                    {/* Left Side: Editorial List */}
                    <div className="lg:col-span-3 flex flex-col gap-4">
                        {newsItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                onMouseEnter={() => setHoveredId(item.id)}
                                className={`group relative p-8 rounded-2xl border transition-all duration-500 cursor-pointer overflow-hidden ${hoveredId === item.id
                                    ? "bg-white/5 border-primary/30 shadow-2xl"
                                    : "bg-transparent border-white/5 hover:border-white/10"
                                    }`}
                            >
                                {/* Glowing Background on Active */}
                                <div className={`absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 transition-opacity duration-500 ${hoveredId === item.id ? "opacity-100" : ""}`} />

                                <div className="relative z-10 flex flex-col gap-4">
                                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
                                        <span className={`px-3 py-1 rounded-full border ${hoveredId === item.id ? "text-primary border-primary/20 bg-primary/10" : "text-slate-500 border-white/5"}`}>
                                            {item.category}
                                        </span>
                                        <span className="text-slate-500 flex items-center gap-1">
                                            <Calendar className="w-3 h-3" /> {item.date}
                                        </span>
                                    </div>

                                    <h3 className={`text-2xl md:text-3xl font-bold transition-colors duration-300 ${hoveredId === item.id ? "text-white" : "text-slate-400 group-hover:text-slate-200"}`}>
                                        {item.title}
                                    </h3>

                                    <div className={`grid transition-all duration-300 ${hoveredId === item.id ? "grid-rows-[1fr] opacity-100 pt-2" : "grid-rows-[0fr] opacity-0"}`}>
                                        <div className="overflow-hidden">
                                            <p className="text-slate-400 leading-relaxed text-sm max-w-xl">
                                                {item.excerpt}
                                            </p>
                                            <div className="mt-4 flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
                                                Read Article <ArrowUpRight className="w-4 h-4" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Right Side: Sticky Preview (Desktop Only) */}
                    <div className="hidden lg:col-span-2 lg:block relative h-full min-h-[500px]">
                        <div className="sticky top-10 w-full aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900/50 backdrop-blur-sm">
                            <AnimatePresence mode="popLayout">
                                {newsItems.map((item) => (
                                    item.id === hoveredId && (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                                            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                            exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                                            transition={{ duration: 0.5, ease: "circOut" }}
                                            className="absolute inset-0"
                                        >
                                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />

                                            {/* Overlay Content */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                                            <div className="absolute bottom-0 left-0 p-8">
                                                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-4 text-white">
                                                    <ArrowUpRight className="w-6 h-6" />
                                                </span>
                                            </div>
                                        </motion.div>
                                    )
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
