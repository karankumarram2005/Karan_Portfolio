import { useRef } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import {
    Code,
    Paintbrush,
    Search,
    Sparkles,
    ArrowUpRight,
    Globe,
    Cpu,
    Layout,
    TrendingUp,
} from "lucide-react";

const SERVICES_DATA = [
    {
        id: "web-dev",
        title: "Full-Stack Development",
        description:
            "Custom, high-performance web applications built with modern frameworks. Optimized for extreme speed, clean architecture, and seamless user experiences across all devices.",
        icon: Code,
        metaIcon: Globe,
        tags: ["React", "Next.js", "Node.js", "MongoDB"],
        color: {
            primary: "rgb(59, 130, 246)",
            secondary: "rgb(6, 182, 212)",
            badgeBg: "bg-blue-500/10",
            badgeBorder: "border-blue-500/20",
            gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
            glow: "rgba(59, 130, 246, 0.15)",
        },
    },
    {
        id: "backend-dev",
        title: "Backend & REST APIs",
        description:
            "Scalable server architectures, resilient RESTful microservices, and secure endpoint integrations powered by Node.js, Express, and robust database indexing.",
        icon: Cpu,
        metaIcon: Layout,
        tags: ["Node.js", "Express.js", "REST APIs", "JWT Auth"],
        color: {
            primary: "rgb(16, 185, 129)",
            secondary: "rgb(20, 184, 166)",
            badgeBg: "bg-emerald-500/10",
            badgeBorder: "border-emerald-500/20",
            gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
            glow: "rgba(16, 185, 129, 0.15)",
        },
    },
    {
        id: "ui-ux",
        title: "Frontend & UI/UX",
        description:
            "User-centered interfaces that blend modern aesthetic appeal with intuitive interactions. Responsive layouts, micro-animations with Framer Motion, and design systems.",
        icon: Paintbrush,
        metaIcon: Layout,
        tags: ["React", "Tailwind CSS", "Framer Motion", "Figma"],
        color: {
            primary: "rgb(139, 92, 246)",
            secondary: "rgb(217, 70, 239)",
            badgeBg: "bg-violet-500/10",
            badgeBorder: "border-violet-500/20",
            gradient: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
            glow: "rgba(139, 92, 246, 0.15)",
        },
    },
    {
        id: "optimization",
        title: "Performance & SEO",
        description:
            "Data-driven web optimization that boosts Core Web Vitals, reduces bundle footprints, enhances SEO rankings, and ensures rock-solid production deployment.",
        icon: Search,
        metaIcon: TrendingUp,
        tags: ["Web Vitals", "Technical SEO", "Performance", "Clean Code"],
        color: {
            primary: "rgb(37, 99, 235)",
            secondary: "rgb(79, 70, 229)",
            badgeBg: "bg-blue-600/10",
            badgeBorder: "border-blue-400/30",
            gradient: "from-blue-600/20 via-indigo-600/10 to-transparent",
            glow: "rgba(37, 99, 235, 0.15)",
        },
    },
];

const ServiceCard = ({ service, onSelectService }) => {
    const cardRef = useRef(null);
    const { isDark } = useTheme();
    const IconComponent = service.icon;
    const MetaIcon = service.metaIcon;

    const mouseX = useMotionValue(-500);
    const mouseY = useMotionValue(-500);

    const smoothX = useSpring(mouseX, { damping: 25, stiffness: 250 });
    const smoothY = useSpring(mouseY, { damping: 25, stiffness: 250 });

    const spotlightBg = useMotionTemplate`radial-gradient(300px circle at ${smoothX}px ${smoothY}px, ${service.color.glow}, transparent 80%)`;

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    const handleMouseLeave = () => {
        mouseX.set(-500);
        mouseY.set(-500);
    };

    const handleClick = () => {
        if (onSelectService) {
            onSelectService(service.id);
        }
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
            tabIndex={0}
            role="button"
            aria-label={`View ${service.title} projects`}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    handleClick();
                }
            }}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6 backdrop-blur-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 cursor-pointer select-none transition-all duration-300 ${
                isDark
                    ? 'bg-slate-900/70 border border-white/5'
                    : 'bg-white/90 border border-slate-200 shadow-md'
            }`}
        >
            {/* Top & Bottom Continuous Flowing Borders */}
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true">
                <motion.span
                    className="absolute top-0 left-0 h-[2px] w-full"
                    style={{
                        background: `linear-gradient(90deg, transparent 0%, ${service.color.primary} 50%, transparent 100%)`,
                    }}
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                        repeat: Infinity,
                        duration: 2,
                        ease: "linear",
                    }}
                />
                <motion.span
                    className="absolute bottom-0 right-0 h-[2px] w-full"
                    style={{
                        background: `linear-gradient(90deg, transparent 0%, ${service.color.secondary} 50%, transparent 100%)`,
                    }}
                    animate={{ x: ["100%", "-100%"] }}
                    transition={{
                        repeat: Infinity,
                        duration: 2,
                        ease: "linear",
                    }}
                />
            </div>

            {/* Spotlight */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: spotlightBg }}
                aria-hidden="true"
            />

            {/* Inner Gradient */}
            <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${service.color.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                aria-hidden="true"
            />

            {/* Header */}
            <div className="relative z-10">
                <div className="flex items-center justify-between pb-3">
                    <div
                        className={`flex items-center justify-center h-10 w-10 rounded-xl ${service.color.badgeBg} border ${service.color.badgeBorder} transition-transform duration-300 group-hover:scale-105`}
                    >
                        <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className={`flex items-center justify-center h-8 w-8 rounded-lg ${service.color.badgeBg} border ${service.color.badgeBorder}`}>
                        <MetaIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                </div>

                <h3 className={`text-xl font-semibold tracking-tight transition-colors duration-200 ${
                    isDark ? 'text-white group-hover:text-slate-100' : 'text-slate-900 group-hover:text-cyan-700'
                }`}>
                    {service.title}
                </h3>
                <p className={`mt-2 text-xs sm:text-sm leading-snug transition-colors duration-200 ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                }`}>
                    {service.description}
                </p>
            </div>

            {/* Footer */}
            <div className={`relative z-10 mt-5 pt-3 flex items-center justify-between gap-3 border-t ${
                isDark ? 'border-slate-800/80' : 'border-slate-200'
            }`}>
                <div className="flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                        <span
                            key={tag}
                            className={`inline-flex items-center rounded-md ${service.color.badgeBg} border ${service.color.badgeBorder} px-2 py-0.5 text-[11px] font-medium`}
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleClick();
                    }}
                    aria-label={`Explore ${service.title}`}
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-105 cursor-pointer ${
                        isDark
                            ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 group-hover:text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 group-hover:text-cyan-700'
                    }`}
                >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
            </div>
        </motion.div>
    );
};

export const Services = ({ onSelectService }) => {
    const { isDark } = useTheme();

    return (
        <section id="services" className={`relative w-full overflow-hidden bg-transparent py-2 sm:py-6 transition-colors duration-300 ${
            isDark ? 'text-slate-100' : 'text-slate-800'
        }`}>
            {/* Outer Glow Background */}
            <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[500px] rounded-full bg-indigo-600/10 blur-[100px]" aria-hidden="true" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold text-indigo-400 border border-indigo-500/20 mb-3">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Specialized Capabilities</span>
                    </div>
                    <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight transition-colors duration-300 ${
                        isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                        Solutions engineered for digital growth.
                    </h2>
                    <p className={`mt-2 text-sm sm:text-base leading-normal transition-colors duration-300 ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                        We combine high-level strategy with modern execution to build performant digital products.
                    </p>
                </div>

                {/* Grid */}
                <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {SERVICES_DATA.map((service) => (
                        <ServiceCard key={service.id} service={service} onSelectService={onSelectService} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;