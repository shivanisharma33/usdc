import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface ServiceCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    delay?: number;
}

export default function ServiceCard({ icon: Icon, title, description, delay = 0 }: ServiceCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={(e) => {
                const { clientX, clientY, currentTarget } = e;
                const { left, top, width, height } = currentTarget.getBoundingClientRect();
                const x = ((clientX - left) / width) * 100;
                const y = ((clientY - top) / height) * 100;
                currentTarget.style.setProperty("--mouse-x", `${x}%`);
                currentTarget.style.setProperty("--mouse-y", `${y}%`);
            }}
            className="service-card group p-10"
        >
            <div className="service-card-glow" />

            <div className="service-card-icon-container">
                <div className="service-card-icon-glow" />
                <Icon className="w-8 h-8 text-white relative z-10 transition-colors duration-500 group-hover:text-primary" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors duration-500 tracking-tight">
                {title}
            </h3>

            <p className="text-slate-400 leading-relaxed text-lg transition-colors duration-500 group-hover:text-slate-300">
                {description}
            </p>

            <div className="mt-8 flex items-center gap-2 text-primary font-bold text-sm tracking-widest uppercase opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                Discover Module <span className="text-lg">→</span>
            </div>
        </motion.div>
    );
}
