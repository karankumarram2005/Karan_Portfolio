import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import {
    Code2,
    Database,
    Zap,
    Terminal,
    Network,
    ShieldCheck,
    CloudLightning,
    Bot,
    Layers,
    Workflow,
    Sparkles,
    CheckCircle2
} from 'lucide-react';
import {
    SiReact,
    SiJavascript,
    SiNextdotjs,
    SiTailwindcss,
    SiFramer,
    SiHtml5,
    SiBootstrap,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiRedis,
    SiRazorpay,
    SiJsonwebtokens,
    SiGit,
    SiDocker,
    SiPostman,
    SiLinux
} from 'react-icons/si';
import { FaAws, FaCss3Alt } from 'react-icons/fa';

const SKILLS_CATEGORIES = [
    {
        id: 'frontend',
        category: 'Frontend Systems',
        tag: 'CLIENT-SIDE ARCHITECTURE',
        icon: Code2,
        accent: '#00f2fe',
        shadowGlow: 'rgba(0, 242, 254, 0.25)',
        description: 'Architecting responsive, high-performance web applications with modular component design, modern state paradigms, and smooth motion.',
        skills: [
            { name: 'React', icon: SiReact, brandColor: '#00f2fe', note: 'Hooks, Context, Architecture' },
            { name: 'JavaScript', icon: SiJavascript, brandColor: '#f7df1e', note: 'ES6+, Async, DOM Engine' },
            { name: 'Next.js', icon: SiNextdotjs, brandColor: '#ffffff', note: 'SSR, Routing & APIs' },
            { name: 'Tailwind CSS', icon: SiTailwindcss, brandColor: '#38bdf8', note: 'Custom Systems & JIT' },
            { name: 'Framer Motion', icon: SiFramer, brandColor: '#ec4899', note: 'Fluid Physics & Gestures' },
            { name: 'HTML5', icon: SiHtml5, brandColor: '#e34f26', note: 'Semantic & Accessibility' },
            { name: 'CSS3', icon: FaCss3Alt, brandColor: '#264de4', note: 'Flexbox, Grid & Animations' },
            { name: 'Bootstrap', icon: SiBootstrap, brandColor: '#7952b3', note: 'Responsive Framework' },
        ]
    },
    {
        id: 'backend',
        category: 'Backend Engineering',
        tag: 'SERVER & RUNTIME LAYERS',
        icon: Terminal,
        accent: '#10b981',
        shadowGlow: 'rgba(16, 185, 129, 0.25)',
        description: 'Engineering asynchronous server-side architectures, resilient RESTful microservices, and event-driven runtime workflows.',
        skills: [
            { name: 'Node.js', icon: SiNodedotjs, brandColor: '#68a063', note: 'Event Loop & Buffer I/O' },
            { name: 'Express.js', icon: SiExpress, brandColor: '#ffffff', note: 'Middlewares & Routing' },
            { name: 'REST APIs', icon: Network, brandColor: '#00f2fe', note: 'Clean Endpoint Architecture' },
            { name: 'MVC Architecture', icon: Layers, brandColor: '#a855f7', note: 'Clean Separation of Concerns' },
            { name: 'Event Emitters', icon: Workflow, brandColor: '#34d399', note: 'Event-Driven Patterns' },
            { name: 'Streams & Buffers', icon: Zap, brandColor: '#fbbf24', note: 'Low-Latency Data Handling' },
            { name: 'Node.js Modules', icon: Code2, brandColor: '#38bdf8', note: 'FS, Path, HTTP, Crypto' },
            { name: 'Web Networking', icon: Network, brandColor: '#60a5fa', note: 'HTTP/HTTPS, TCP/IP, CORS' },
        ]
    },
    {
        id: 'databases',
        category: 'Databases & Cloud',
        tag: 'STORAGE & INFRASTRUCTURE',
        icon: Database,
        accent: '#3b82f6',
        shadowGlow: 'rgba(59, 130, 246, 0.25)',
        description: 'Designing data schemas, indexing patterns, in-memory caching layers, and production cloud infrastructure.',
        skills: [
            { name: 'MongoDB', icon: SiMongodb, brandColor: '#47a248', note: 'Document Store & Aggregations' },
            { name: 'Mongoose ODM', icon: Database, brandColor: '#e11d48', note: 'Schemas, Validation & Hooks' },
            { name: 'Redis Caching', icon: SiRedis, brandColor: '#dc382d', note: 'In-Memory Store & Pub/Sub' },
            { name: 'AWS Cloud / S3', icon: FaAws, brandColor: '#ff9900', note: 'Media Storage & Buckets' },
            { name: 'Razorpay Integration', icon: SiRazorpay, brandColor: '#0284c7', note: 'Checkout & Webhooks' },
            { name: 'CI/CD Pipelines', icon: CloudLightning, brandColor: '#38bdf8', note: 'Automated Build & Deploy' },
            { name: 'Cloud Deployment', icon: CloudLightning, brandColor: '#10b981', note: 'Vercel, Render & VPS' },
            { name: 'Database Indexing', icon: Database, brandColor: '#a855f7', note: 'Query Optimization' },
        ]
    },
    {
        id: 'security-tools',
        category: 'Security, AI & DevOps',
        tag: 'SECURITY & NEXT-GEN TOOLS',
        icon: ShieldCheck,
        accent: '#a855f7',
        shadowGlow: 'rgba(168, 85, 247, 0.25)',
        description: 'Hardening system security endpoints, connecting generative AI intelligence, and utilizing modern developer toolchains.',
        skills: [
            { name: 'JWT Authentication', icon: SiJsonwebtokens, brandColor: '#fb7185', note: 'Stateless Tokens & Cookies' },
            { name: 'Role-Based Access', icon: ShieldCheck, brandColor: '#34d399', note: 'RBAC Authorization Engine' },
            { name: 'App Security', icon: ShieldCheck, brandColor: '#38bdf8', note: 'Sanitization & Rate Limiting' },
            { name: 'Git & GitHub', icon: SiGit, brandColor: '#f05032', note: 'Version Control & Workflows' },
            { name: 'Docker', icon: SiDocker, brandColor: '#2496ed', note: 'Containerization Basics' },
            { name: 'Postman', icon: SiPostman, brandColor: '#ff6c37', note: 'API Testing & Documentation' },
            { name: 'OpenAI API & AI', icon: Bot, brandColor: '#14b8a6', note: 'LLM Prompting & Features' },
            { name: 'Linux & Terminal', icon: SiLinux, brandColor: '#facc15', note: 'Bash, Scripts & Server Ops' },
        ]
    }
];

function Skills() {
    const [activeCategory, setActiveCategory] = useState(SKILLS_CATEGORIES[0]);
    const ActiveIcon = activeCategory.icon;
    const { isDark } = useTheme();

    return (
        <section
            id="skills"
            className={`relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] py-16 overflow-hidden select-none border-t transition-colors duration-300 ${
                isDark
                    ? 'bg-[#070a12] border-white/5'
                    : 'bg-[#f8fafc] border-slate-200'
            }`}
        >
            {/* Ambient Background Dynamic Orb */}
            <div
                className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none transition-all duration-1000 -z-10 opacity-20"
                style={{ backgroundColor: activeCategory.accent }}
            />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ================= SECTION HEADER ================= */}
                <div className="text-center mb-10 space-y-3">
                    <div className="inline-flex items-center space-x-2 rounded-full border border-[#00f2fe]/30 bg-[#00f2fe]/10 px-3.5 py-1 font-mono text-xs text-[#00f2fe]">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span className="tracking-wider">TECHNICAL ARSENAL</span>
                    </div>

                    <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight transition-colors duration-300 ${
                        isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                        Engineering Mastery &amp;{' '}
                        <span className="bg-gradient-to-r from-[#00f2fe] via-[#22d3ee] to-[#4facfe] bg-clip-text text-transparent">
                            Tech Stack
                        </span>
                    </h2>

                    <p className={`text-xs sm:text-sm font-sans tracking-wide max-w-2xl mx-auto leading-relaxed transition-colors duration-300 ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                        A focused breakdown of production-tested frameworks, backend architectures, database systems, and developer tooling.
                    </p>
                </div>

                {/* ================= 4 MASTER CATEGORY TABS ================= */}
                <div className="w-full max-w-4xl mx-auto mb-8">
                    <div className={`grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 p-1.5 rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
                        isDark
                            ? 'border-white/10 bg-[#080d16]/80'
                            : 'border-slate-200/90 bg-white/90 shadow-sm'
                    }`}>
                        {SKILLS_CATEGORIES.map((item) => {
                            const ItemIcon = item.icon;
                            const isActive = activeCategory.id === item.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setActiveCategory(item)}
                                    className={`relative flex items-center justify-center space-x-2 px-3 py-3 rounded-xl cursor-pointer font-mono text-xs sm:text-sm font-medium transition-all duration-300 ${
                                        isActive
                                            ? isDark
                                                ? 'text-white border border-white/10 bg-white/[0.04]'
                                                : 'text-slate-900 border border-slate-300 bg-white shadow-sm font-semibold'
                                            : isDark
                                                ? 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]'
                                                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                                    }`}
                                >
                                    <ItemIcon
                                        className="h-4 w-4 shrink-0 transition-all duration-300"
                                        style={{
                                            color: isActive ? item.accent : '#94a3b8',
                                            filter: isActive ? `drop-shadow(0 0 6px ${item.accent})` : 'none'
                                        }}
                                    />
                                    <span className="truncate">{item.category}</span>

                                    {/* Active Bottom Glow Indicator */}
                                    {isActive && (
                                        <motion.div
                                            layoutId="skillsActiveTabGlow"
                                            className="absolute bottom-0 left-3 right-3 h-[2px] rounded-t-full"
                                            style={{
                                                backgroundColor: item.accent,
                                                boxShadow: `0 -1px 8px ${item.accent}, 0 0 12px ${item.accent}`
                                            }}
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* ================= MAIN CONSOLE HUD CARD ================= */}
                <div className="relative w-full max-w-6xl mx-auto">
                    <div
                        className={`relative p-6 sm:p-10 rounded-3xl border backdrop-blur-2xl overflow-hidden shadow-2xl transition-all duration-700 ${
                            isDark
                                ? 'border-white/10 bg-[#080d16]/85 text-white'
                                : 'border-slate-200/90 bg-white/95 text-slate-800 shadow-xl'
                        }`}
                        style={{
                            boxShadow: isDark
                                ? `0 30px 60px -20px ${activeCategory.accent}20, inset 0 0 20px rgba(255, 255, 255, 0.02)`
                                : `0 20px 40px -15px ${activeCategory.accent}25, 0 4px 6px -2px rgba(0, 0, 0, 0.05)`
                        }}
                    >
                        {/* Ambient Corner Light */}
                        <div
                            className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-[120px] transition-all duration-700 pointer-events-none -z-10"
                            style={{ backgroundColor: `${activeCategory.accent}15` }}
                        />

                        {/* Top Neon Shimmer Line */}
                        <div
                            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-all duration-700"
                            style={{
                                background: `linear-gradient(90deg, transparent, ${activeCategory.accent}, transparent)`,
                            }}
                        />

                        {/* HUD Tech Corner Accents */}
                        <div className={`pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l-2 border-t-2 ${isDark ? 'border-white/20' : 'border-slate-300'}`} />
                        <div className={`pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r-2 border-t-2 ${isDark ? 'border-white/20' : 'border-slate-300'}`} />
                        <div className={`pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b-2 border-l-2 ${isDark ? 'border-white/20' : 'border-slate-300'}`} />
                        <div className={`pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b-2 border-r-2 ${isDark ? 'border-white/20' : 'border-slate-300'}`} />

                        <div className="relative z-10 space-y-6">

                            {/* ================= CARD HEADER BLOCK ================= */}
                            <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-5 gap-4 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                                <div className="space-y-1.5 max-w-2xl">
                                    <div className="flex items-center space-x-3.5">
                                        {/* Squircle Animated Icon */}
                                        <div
                                            className={`relative p-3 rounded-2xl shrink-0 overflow-hidden border flex items-center justify-center ${
                                                isDark ? 'border-white/10' : 'border-slate-200'
                                            }`}
                                            style={{
                                                background: `linear-gradient(135deg, ${activeCategory.accent}30, ${activeCategory.accent}08)`,
                                                boxShadow: `0 8px 20px -4px ${activeCategory.accent}30`
                                            }}
                                        >
                                            <AnimatePresence mode="wait">
                                                <motion.div
                                                    key={activeCategory.id}
                                                    initial={{ opacity: 0, scale: 0.3, rotate: -90 }}
                                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                                    exit={{ opacity: 0, scale: 0.3, rotate: 90 }}
                                                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                                                >
                                                    <ActiveIcon
                                                        className={`h-6 w-6 ${isDark ? 'text-white' : 'text-slate-800'}`}
                                                        style={{ filter: `drop-shadow(0 0 6px ${activeCategory.accent})` }}
                                                    />
                                                </motion.div>
                                            </AnimatePresence>
                                        </div>

                                        <div>
                                            <span
                                                className="block font-mono text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors duration-300"
                                                style={{ color: activeCategory.accent }}
                                            >
                                                {activeCategory.tag}
                                            </span>
                                            <h3 className={`text-xl sm:text-2xl font-black tracking-wide ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                                {activeCategory.category}
                                            </h3>
                                        </div>
                                    </div>

                                    <p className={`text-xs sm:text-sm leading-relaxed pt-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                                        {activeCategory.description}
                                    </p>
                                </div>

                                {/* Status Counter Badge */}
                                <div className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-full border shrink-0 self-start sm:self-center ${
                                    isDark
                                        ? 'bg-white/[0.03] border-white/10 text-slate-300'
                                        : 'bg-slate-100 border-slate-200 text-slate-700'
                                }`}>
                                    <span className="relative flex h-2 w-2">
                                        <span
                                            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                                            style={{ backgroundColor: activeCategory.accent }}
                                        />
                                        <span
                                            className="relative inline-flex rounded-full h-2 w-2"
                                            style={{ backgroundColor: activeCategory.accent }}
                                        />
                                    </span>
                                    <span className="text-[10px] font-mono uppercase tracking-wider">
                                        {activeCategory.skills.length} MODULES &bull; VERIFIED
                                    </span>
                                </div>
                            </div>

                            {/* ================= 8 TECH GRID CARDS ================= */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeCategory.id}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
                                >
                                    {activeCategory.skills.map((skill, index) => {
                                        const SkillIcon = skill.icon;
                                        // For white brand colors (Next.js, Express.js), switch to sleek dark slate in light theme
                                        const effectiveBrandColor = (!isDark && (skill.brandColor === '#ffffff' || skill.brandColor?.toLowerCase() === '#fff'))
                                            ? '#0f172a'
                                            : (skill.brandColor || activeCategory.accent);

                                        return (
                                            <motion.div
                                                key={skill.name}
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: index * 0.035, duration: 0.25 }}
                                                whileHover={{
                                                    scale: 1.03,
                                                    y: -3,
                                                    borderColor: `${activeCategory.accent}50`,
                                                }}
                                                className={`group relative flex flex-col justify-between p-4 rounded-xl border transition-all duration-300 cursor-default overflow-hidden ${
                                                    isDark
                                                        ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]'
                                                        : 'bg-slate-50/90 border-slate-200 hover:bg-white hover:shadow-md'
                                                }`}
                                            >
                                                {/* Left Accent Neon Edge on Hover */}
                                                <div
                                                    className="absolute left-0 top-0 bottom-0 w-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                    style={{ backgroundColor: effectiveBrandColor }}
                                                />

                                                {/* Top Row: Icon + Glow Indicator */}
                                                <div className="flex items-center justify-between mb-3">
                                                    <div
                                                        className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-110 ${
                                                            isDark ? 'border-white/10 bg-white/[0.03]' : 'border-slate-200 bg-white shadow-sm'
                                                        }`}
                                                        style={{
                                                            boxShadow: isDark
                                                                ? `0 0 12px ${effectiveBrandColor}20`
                                                                : '0 1px 3px rgba(0,0,0,0.06)'
                                                        }}
                                                    >
                                                        <SkillIcon
                                                            className="h-5 w-5 transition-all duration-300"
                                                            style={{
                                                                color: effectiveBrandColor,
                                                                filter: isDark ? `drop-shadow(0 0 4px ${effectiveBrandColor}60)` : 'none'
                                                            }}
                                                        />
                                                    </div>

                                                    <span
                                                        className="h-2 w-2 rounded-full opacity-30 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300"
                                                        style={{
                                                            backgroundColor: effectiveBrandColor,
                                                            boxShadow: isDark ? `0 0 8px ${effectiveBrandColor}` : 'none'
                                                        }}
                                                    />
                                                </div>

                                                {/* Bottom Row: Name + Note */}
                                                <div>
                                                    <h4 className={`font-bold text-sm transition-colors duration-200 ${
                                                        isDark ? 'text-white group-hover:text-[#00f2fe]' : 'text-slate-900 group-hover:text-cyan-600'
                                                    }`}>
                                                        {skill.name}
                                                    </h4>
                                                    <p className={`text-[10px] font-mono mt-0.5 truncate ${
                                                        isDark ? 'text-slate-400' : 'text-slate-500'
                                                    }`}>
                                                        {skill.note}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </motion.div>
                            </AnimatePresence>

                            {/* ================= TERMINAL FOOTER INFO ================= */}
                            <div className={`pt-5 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono ${
                                isDark ? 'border-white/5 text-slate-500' : 'border-slate-200 text-slate-500'
                            }`}>
                                <div className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe]" />
                                    <span>SYSTEM ARCHITECTURE: MERN FULL-STACK // PRODUCTION TESTED</span>
                                </div>
                                <div className="flex items-center gap-2 text-slate-400">
                                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                    <span>STATUS: INDUSTRY STANDARDS COMPLIANT</span>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Skills;
