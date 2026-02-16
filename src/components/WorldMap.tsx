import { motion } from "framer-motion";

const locations = [
    { x: 20, y: 35, name: "San Francisco", region: "NA" },
    { x: 28, y: 38, name: "New York", region: "NA" },
    { x: 48, y: 30, name: "London", region: "EU" },
    { x: 52, y: 32, name: "Frankfurt", region: "EU" },
    { x: 75, y: 40, name: "Singapore", region: "APAC" },
    { x: 82, y: 35, name: "Tokyo", region: "APAC" },
    { x: 80, y: 65, name: "Sydney", region: "APAC" },
    { x: 55, y: 55, name: "Dubai", region: "MEA" },
    { x: 32, y: 75, name: "São Paulo", region: "LATAM" }
];

const connections = [
    { from: 0, to: 2 }, // SF -> London
    { from: 1, to: 3 }, // NY -> Frankfurt
    { from: 2, to: 4 }, // London -> Singapore
    { from: 4, to: 5 }, // Singapore -> Tokyo
    { from: 4, to: 6 }, // Singapore -> Sydney
    { from: 3, to: 7 }, // Frankfurt -> Dubai
    { from: 1, to: 8 }, // NY -> Sao Paulo
    { from: 0, to: 5, curve: true }, // SF -> Tokyo (Pacific)
];

export default function WorldMap() {
    return (
        <div className="relative w-full aspect-[2/1] bg-slate-900/50 rounded-3xl border border-white/5 overflow-hidden backdrop-blur-sm">
            {/* Abstract Map Background using Dots/Grid or simple shapes */}
            <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                        <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
                            <circle cx="2" cy="2" r="0.5" fill="currentColor" className="text-slate-500" />
                        </pattern>
                    </defs>
                    <rect width="100" height="100" fill="url(#grid)" />
                </svg>
            </div>

            {/* World Shape (Simplified Geometric Representation) */}
            <div className="absolute inset-0 pointer-events-none">
                <svg className="w-full h-full text-slate-700/30 fill-current" viewBox="0 0 1000 500">
                    {/* North America */}
                    <path d="M150,50 L300,50 L350,150 L300,250 L150,200 Z" />
                    {/* South America */}
                    <path d="M250,300 L350,300 L320,450 L250,400 Z" />
                    {/* Europe */}
                    <path d="M450,50 L550,50 L550,150 L450,150 Z" />
                    {/* Africa */}
                    <path d="M450,200 L580,200 L580,350 L500,400 L450,300 Z" />
                    {/* Asia */}
                    <path d="M600,50 L850,50 L900,250 L750,300 L600,200 Z" />
                    {/* Australia */}
                    <path d="M750,350 L880,350 L880,450 L750,450 Z" />
                </svg>
            </div>

            {/* Better World Map SVG (Silhouettes) - Replacing geom shapes with a decent path if possible, 
          but for now, let's use a nice subtle image or a constructed dot map. 
          Actually, let's use the locations and connections to create the "Network" feel which is more important than the landmass.
      */}

            <div className="absolute inset-0">
                {/* World Map Image Overlay (Optional, if we had one) */}
                <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-cover opacity-[0.03] invert" style={{ backgroundPosition: 'center' }} />
            </div>

            {/* Connections (Arcs) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-primary/20" viewBox="0 0 100 100" preserveAspectRatio="none">
                {connections.map((conn, i) => {
                    const start = locations[conn.from];
                    const end = locations[conn.to];
                    // Simple quadratic bezier curve simulation
                    // If crossing the dateline (Pacific), we'd need more complex logic, but for simple visual:
                    const midX = (start.x + end.x) / 2;
                    const midY = (start.y + end.y) / 2 - (conn.curve ? 20 : 10); // Arch up

                    return (
                        <motion.path
                            key={i}
                            d={`M${start.x},${start.y} Q${midX},${midY} ${end.x},${end.y}`}
                            fill="none"
                            strokeWidth="0.2"
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 1.5, delay: 0.5 + i * 0.1, ease: "easeInOut" }}
                        />
                    );
                })}
            </svg>

            {/* Locations */}
            {locations.map((loc, i) => (
                <div
                    key={loc.name}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                    style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                >
                    {/* Pulse */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: [1, 2, 2], opacity: [0.8, 0, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                        className="absolute inset-0 w-full h-full bg-primary/50 rounded-full"
                    />

                    {/* Dot */}
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="relative w-2 h-2 md:w-3 md:h-3 bg-white rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)] z-10 hover:bg-primary transition-colors"
                    />

                    {/* Tooltip */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-slate-900/90 border border-white/10 rounded-lg text-[10px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20">
                        {loc.name}
                    </div>
                </div>
            ))}

            {/* Stats Overlay */}
            <div className="absolute bottom-6 left-6 flex gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-mono text-slate-400">SYSTEM NORMAL</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-xs font-mono text-slate-400">9 ACTIVE REGIONS</span>
                </div>
            </div>
        </div>
    );
}
