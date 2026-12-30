import { useState, useEffect } from 'react';
import {
    Mail,
    ArrowUpRight,
    Code2,
    CheckCircle2,
    Copy,
    ArrowUp,
    MapPin,
    Clock,
    Radio,
    Terminal,
    Briefcase
} from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaInstagram, FaFacebookF } from 'react-icons/fa';
import profileImg from '/Karan-image.png';
import { useTheme } from '../../context/ThemeContext';

function Footer() {
    const { isDark } = useTheme();
    const [copied, setCopied] = useState(false);
    const [time, setTime] = useState('');

    const contactDetails = {
        email: "karank41521@gmail.com",
        github: "https://github.com/karankumarram2005",
        linkedin: "https://www.linkedin.com/in/karan-kumar-ram-b6b68338b/",
        instagram: "https://www.instagram.com/karankaushal581/",
        facebook: "https://www.facebook.com/profile.php?id=100094689143211"
    };

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Skills & Stack', href: '#skills' },
        { name: 'Services', href: '#services' },
        { name: 'Interactive Terminal', href: '#terminal' },
        { name: 'Featured Projects', href: '#projects' },
        { name: 'Get In Touch', href: '#contact' },
    ];

    // Background Twinkling Stars (Surrounding sides and outer atmosphere)
    const outerStars = [
        { top: '6%', left: '3%', size: '3px', color: '#00f2fe', delay: '0s', duration: '2.4s' },
        { top: '16%', left: '5%', size: '2px', color: '#ffffff', delay: '1.2s', duration: '3.1s' },
        { top: '32%', left: '2%', size: '4px', color: '#4facfe', delay: '0.5s', duration: '2.8s' },
        { top: '54%', left: '4%', size: '3px', color: '#00f2fe', delay: '1.7s', duration: '3.5s' },
        { top: '74%', left: '2.5%', size: '2.5px', color: '#ffffff', delay: '0.3s', duration: '2.2s' },
        { top: '90%', left: '5%', size: '3px', color: '#4facfe', delay: '2.1s', duration: '2.9s' },
        { top: '8%', right: '3%', size: '3px', color: '#00f2fe', delay: '0.8s', duration: '3s' },
        { top: '22%', right: '6%', size: '2px', color: '#ffffff', delay: '2s', duration: '2.7s' },
        { top: '40%', right: '2%', size: '4px', color: '#4facfe', delay: '1.4s', duration: '3.4s' },
        { top: '60%', right: '5%', size: '3px', color: '#00f2fe', delay: '0.4s', duration: '2.5s' },
        { top: '78%', right: '2.5%', size: '2.5px', color: '#ffffff', delay: '1.6s', duration: '3.2s' },
        { top: '92%', right: '4%', size: '3.5px', color: '#00f2fe', delay: '0.9s', duration: '2.6s' },
        { top: '3%', left: '26%', size: '2px', color: '#00f2fe', delay: '1.1s', duration: '2.9s' },
        { top: '4%', right: '30%', size: '3px', color: '#4facfe', delay: '0.7s', duration: '3.3s' },
    ];

    // Real-time IST clock for the live telemetry HUD
    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString('en-US', {
                    timeZone: 'Asia/Kolkata',
                    hour12: true,
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                })
            );
        };
        updateClock();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleEmailClick = () => {
        window.location.href = `mailto:${contactDetails.email}`;
    };

    const handleCopyEmail = (e) => {
        e.stopPropagation();
        navigator.clipboard.writeText(contactDetails.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleNavClick = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            const navbarOffset = 70;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    };

    return (
        <footer className={`relative flex w-full flex-col justify-between overflow-hidden border-t pt-10 pb-6 transition-colors duration-300 ${isDark ? 'border-white/10 bg-[#050810] text-slate-100' : 'border-slate-200 bg-slate-100 text-slate-800'
            }`}>
            {/* Inline CSS Keyframes for Realistic Twinkling Stars */}
            <style>{`
                @keyframes footerTwinkle {
                    0%, 100% {
                        opacity: 0.2;
                        transform: scale(0.6);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.4);
                        box-shadow: 0 0 10px currentColor, 0 0 18px currentColor;
                    }
                }
            `}</style>

            {/* ================= AMBIENT BACKGROUND GLOWS ================= */}
            <div
                className="pointer-events-none absolute -left-20 top-0 h-96 w-96 rounded-full opacity-20 blur-[150px]"
                style={{ background: '#00f2fe' }}
            />
            <div
                className="pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full opacity-15 blur-[160px]"
                style={{ background: '#4facfe' }}
            />

            {/* Outer Twinkling Stars (Surrounding sides and ambient background) */}
            {outerStars.map((star, idx) => (
                <span
                    key={`outer-star-${idx}`}
                    className="pointer-events-none absolute rounded-full"
                    style={{
                        top: star.top,
                        left: star.left,
                        right: star.right,
                        width: star.size,
                        height: star.size,
                        backgroundColor: star.color,
                        color: star.color,
                        animation: `footerTwinkle ${star.duration} ease-in-out ${star.delay} infinite`,
                    }}
                />
            ))}

            {/* Subtle Star/Grid Matrix Overlay */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                }}
            />

            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col space-y-10 px-4 sm:px-6 lg:px-8">

                {/* ================= MAIN CYBERPUNK HUD CONTAINER ================= */}
                <div className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${isDark ? 'border-white/10 bg-[#080d16]/70 shadow-2xl backdrop-blur-xl' : 'border-slate-200 bg-white/95 shadow-xl'
                    }`}>

                    {/* Top Neon Laser Shimmer */}
                    <div
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-90"
                        style={{
                            background:
                                'linear-gradient(90deg, transparent, #00f2fe, #4facfe, #00f2fe, transparent)',
                        }}
                    />

                    {/* HUD Corner Tech Accents */}
                    <div className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-[#00f2fe]/50" />
                    <div className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-[#4facfe]/50" />
                    <div className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-[#00f2fe]/30" />
                    <div className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-[#4facfe]/30" />

                    <div className={`grid grid-cols-1 divide-y lg:grid-cols-12 lg:divide-y-0 lg:divide-x ${isDark ? 'divide-white/10' : 'divide-slate-200'
                        }`}>

                        {/* ================= COLUMN 1: IDENTITY & PROFILE (lg:col-span-5) ================= */}
                        <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                            <div>
                                {/* Profile Badge + Zoomed Avatar */}
                                <div className="flex items-center gap-4">
                                    <div className="relative group shrink-0">
                                        <div
                                            className="absolute -inset-1 rounded-full opacity-50 blur-md transition-opacity duration-300 group-hover:opacity-90"
                                            style={{
                                                background: 'linear-gradient(135deg, #00f2fe, #4facfe)',
                                            }}
                                        />
                                        <div className="relative h-22 w-22 overflow-hidden rounded-full border-2 border-[#00f2fe] bg-[#070d17] shadow-[0_0_20px_rgba(0,242,254,0.35)] sm:h-24 sm:w-24">
                                            <img
                                                src={profileImg}
                                                alt="Karan Kumar Ram"
                                                className="h-full w-full rounded-full object-cover object-[center_15%] scale-125 transition-transform duration-500 group-hover:scale-135"
                                            />
                                        </div>

                                        {/* Status Dot */}
                                        <span className="absolute bottom-1 right-1 flex h-4 w-4">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                                            <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-[#080d16] bg-emerald-500" />
                                        </span>
                                    </div>

                                    <div className="min-w-0">
                                        <div className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#00f2fe]">
                                            <Code2 className="h-3 w-3 shrink-0" />
                                            <span>Full Stack Developer</span>
                                        </div>
                                        <h3 className={`mt-1 text-lg font-black tracking-tight whitespace-nowrap sm:text-xl xl:text-2xl ${isDark ? 'text-white' : 'text-slate-900'
                                            }`}>
                                            Karan{' '}
                                            <span className="bg-gradient-to-r from-[#00f2fe] to-[#4facfe] bg-clip-text text-transparent">
                                                Kumar Ram
                                            </span>
                                        </h3>
                                        <p className={`mt-1 font-mono text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                            &lt;Build • Learn • Ship /&gt;
                                        </p>
                                    </div>
                                </div>

                                <p className={`mt-5 text-xs leading-6 sm:text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                                    Architecting modern web applications with clean code, responsive
                                    design systems, and scalable full-stack infrastructure.
                                </p>
                            </div>

                            {/* Status Pill */}
                            <div className="mt-6 flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2">
                                <div className="flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                                    <span className="font-mono text-[11px] font-medium text-emerald-300">
                                        Available for Opportunities
                                    </span>
                                </div>
                                <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-400/70">
                                    Full-Time / Freelance
                                </span>
                            </div>
                        </div>

                        {/* ================= COLUMN 2: QUICK NAVIGATION (lg:col-span-3) ================= */}
                        <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:col-span-3">
                            <div>
                                <div className="mb-4 flex items-center gap-2">
                                    <Terminal className="h-4 w-4 text-[#00f2fe]" />
                                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-[#00f2fe]">
                                        Quick Navigation
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                    {navLinks.map((link) => (
                                        <a
                                            key={link.name}
                                            href={link.href}
                                            onClick={(e) => handleNavClick(e, link.href)}
                                            className={`group flex items-center justify-between rounded-lg border px-3.5 py-2.5 transition-all duration-200 ${isDark
                                                ? 'border-white/5 bg-white/[0.02] hover:border-[#00f2fe]/40 hover:bg-[#00f2fe]/5'
                                                : 'border-slate-200 bg-slate-50 hover:border-cyan-500/40 hover:bg-cyan-50'
                                                }`}
                                        >
                                            <span className={`truncate text-xs font-medium transition-colors ${isDark ? 'text-slate-300 group-hover:text-white' : 'text-slate-700 group-hover:text-slate-900'
                                                }`}>
                                                {link.name}
                                            </span>
                                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00f2fe]" />
                                        </a>
                                    ))}
                                </div>
                            </div>

                            {/* Tech Stack Callout */}
                            <div className={`mt-6 rounded-xl border p-3 ${isDark ? 'border-white/5 bg-white/[0.02]' : 'border-slate-200 bg-slate-50'}`}>
                                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                                    <span className="flex items-center gap-1.5 text-slate-400">
                                        <Briefcase className="h-3 w-3 text-[#4facfe]" />
                                        CORE STACK
                                    </span>
                                    <span className="text-[#00f2fe]">MERN + Next.js</span>
                                </div>
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                    {['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind', 'JavaScript'].map((tech) => (
                                        <span
                                            key={tech}
                                            className={`rounded-md border px-2 py-0.5 font-mono text-[9px] ${isDark ? 'border-white/5 bg-white/5 text-slate-300' : 'border-slate-200 bg-white text-slate-700'
                                                }`}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ================= COLUMN 3: TELEMETRY & CONNECT (lg:col-span-4) ================= */}
                        <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
                            <div>
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Radio className="h-4 w-4 animate-pulse text-[#00f2fe]" />
                                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-[#00f2fe]">
                                            System Telemetry
                                        </span>
                                    </div>
                                </div>

                                {/* Live Telemetry Metrics */}
                                <div className="space-y-2 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs font-mono">
                                    <div className="flex items-center justify-between text-slate-300">
                                        <span className="flex items-center gap-1.5 text-slate-500">
                                            <Clock className="h-3 w-3 text-[#00f2fe]" />
                                            LOCAL TIME:
                                        </span>
                                        <span className="font-semibold text-[#00f2fe] tracking-wider">
                                            {time || '12:00:00 PM'} <span className="text-[9px] text-slate-400">IST</span>
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-slate-300">
                                        <span className="flex items-center gap-1.5 text-slate-500">
                                            <MapPin className="h-3 w-3 text-[#4facfe]" />
                                            LOCATION:
                                        </span>
                                        <span className="text-slate-200">
                                            Bihar, India <span className="text-[9px] text-slate-500">(UTC+5:30)</span>
                                        </span>
                                    </div>
                                </div>

                                {/* Email Quick Copy Action */}
                                <div className="mt-4">
                                    <div className="group/email flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2.5 transition-all duration-300 hover:border-[#00f2fe]/40 hover:bg-[#00f2fe]/5">
                                        <button
                                            type="button"
                                            onClick={handleEmailClick}
                                            className="flex min-w-0 items-center gap-2.5 text-left"
                                        >
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-colors group-hover/email:border-[#00f2fe]/40 group-hover/email:text-[#00f2fe]">
                                                <Mail className="h-3.5 w-3.5" />
                                            </div>
                                            <div className="min-w-0">
                                                <span className="block font-mono text-[7px] uppercase tracking-widest text-slate-500">
                                                    DIRECT INBOX
                                                </span>
                                                <span className="block truncate text-xs font-medium text-slate-200 transition-colors group-hover/email:text-white">
                                                    {contactDetails.email}
                                                </span>
                                            </div>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={handleCopyEmail}
                                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-[#00f2fe]/40 hover:text-[#00f2fe]"
                                            title="Copy Email"
                                        >
                                            {copied ? (
                                                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                                            ) : (
                                                <Copy className="h-3.5 w-3.5" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Social Grid */}
                            <div className="mt-4">
                                <span className="mb-2 block font-mono text-[8px] uppercase tracking-[0.2em] text-slate-500">
                                    CONNECT CHANNELS
                                </span>
                                <div className="grid grid-cols-4 gap-2">
                                    <a
                                        href={contactDetails.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="GitHub Profile"
                                        className="group/social flex h-10 items-center justify-center rounded-lg border border-[#00f2fe]/35 bg-[#00f2fe]/5 transition-all duration-300 hover:border-[#00f2fe] hover:bg-[#00f2fe]/15 hover:shadow-[0_0_12px_rgba(0,242,254,0.25)]"
                                    >
                                        <FaGithub className="h-4 w-4 text-[#00f2fe] transition-all duration-300 group-hover/social:scale-110 group-hover/social:text-white" />
                                    </a>

                                    <a
                                        href={contactDetails.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LinkedIn Profile"
                                        className="group/social flex h-10 items-center justify-center rounded-lg border border-[#00f2fe]/35 bg-[#00f2fe]/5 transition-all duration-300 hover:border-[#00f2fe] hover:bg-[#00f2fe]/15 hover:shadow-[0_0_12px_rgba(0,242,254,0.25)]"
                                    >
                                        <FaLinkedinIn className="h-4 w-4 text-[#00f2fe] transition-all duration-300 group-hover/social:scale-110 group-hover/social:text-white" />
                                    </a>

                                    <a
                                        href={contactDetails.instagram || '#'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Instagram Profile"
                                        className="group/social flex h-10 items-center justify-center rounded-lg border border-[#00f2fe]/35 bg-[#00f2fe]/5 transition-all duration-300 hover:border-[#00f2fe] hover:bg-[#00f2fe]/15 hover:shadow-[0_0_12px_rgba(0,242,254,0.25)]"
                                    >
                                        <FaInstagram className="h-4 w-4 text-[#00f2fe] transition-all duration-300 group-hover/social:scale-110 group-hover/social:text-white" />
                                    </a>

                                    <a
                                        href={contactDetails.facebook || '#'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Facebook Profile"
                                        className="group/social flex h-10 items-center justify-center rounded-lg border border-[#00f2fe]/35 bg-[#00f2fe]/5 transition-all duration-300 hover:border-[#00f2fe] hover:bg-[#00f2fe]/15 hover:shadow-[0_0_12px_rgba(0,242,254,0.25)]"
                                    >
                                        <FaFacebookF className="h-4 w-4 text-[#00f2fe] transition-all duration-300 group-hover/social:scale-110 group-hover/social:text-white" />
                                    </a>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Futuristic Cyberpunk Bottom Accent Strip */}
                    <div className={`relative flex h-8 w-full items-center justify-between border-t px-6 ${isDark ? 'border-white/10 bg-[#070b12]' : 'border-slate-200 bg-slate-50'
                        }`}>
                        <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe]" />
                            <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-slate-500">
                                SYSTEM INTEGRITY // 100% OPERATIONAL
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-[#00f2fe] to-[#4facfe]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                        </div>
                    </div>
                </div>

                {/* ================= BOTTOM BAR ================= */}
                <div className="flex w-full flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 font-mono text-[11px] text-slate-500">
                        <span>© {new Date().getFullYear()}</span>
                        <span className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>Karan Kumar Ram</span>
                        <span>•</span>
                        <span>Crafted with passion &amp; precision.</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            <span>Built with</span>
                            <span className="text-[#00f2fe]">React</span>
                            <span>+</span>
                            <span className="text-[#4facfe]">Tailwind</span>
                        </div>

                        <button
                            type="button"
                            onClick={scrollToTop}
                            className={`group flex items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-[10px] transition-all cursor-pointer ${isDark
                                ? 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-[#00f2fe]/40 hover:bg-[#00f2fe]/10 hover:text-[#00f2fe]'
                                : 'border-slate-300 bg-white text-slate-700 hover:border-cyan-500 hover:text-cyan-700 shadow-sm'
                                }`}
                        >
                            <span>BACK TO TOP</span>
                            <ArrowUp className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5" />
                        </button>
                    </div>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
