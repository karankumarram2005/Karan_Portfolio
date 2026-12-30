import { useState } from 'react';
import {
    Mail,
    Send,
    Check,
    Copy,
    Sparkles,
    MessageSquare,
    Clock,
    ShieldCheck,
    Terminal,
    Zap,
    CheckCircle2
} from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaInstagram, FaFacebookF } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

function Contact() {
    const { isDark } = useTheme();
    const contactDetails = {
        email: "karank41521@gmail.com",
        github: "https://github.com/karankumarram2005",
        linkedin: "https://www.linkedin.com/in/karan-kumar-ram-b6b68338b/",
        instagram: "https://www.instagram.com/karankaushal581/",
        facebook: "https://www.facebook.com/profile.php?id=100094689143211"
    };

    const projectTypes = [
        'Full-Stack App',
        'Frontend / UI',
        'Freelance Contract',
        'Collaboration',
        'Just Saying Hi'
    ];

    const [selectedType, setSelectedType] = useState('Full-Stack App');
    const [copied, setCopied] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(contactDetails.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        const subject = encodeURIComponent(`[${selectedType}] Portfolio Inquiry from ${formData.name}`);
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\nInquiry Type: ${selectedType}\n\nMessage:\n${formData.message}`
        );
        const mailtoUri = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`;

        setTimeout(() => {
            window.location.href = mailtoUri;
        }, 500);

        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <section id="contact" className="relative w-full overflow-hidden border-t border-white/5 pt-16 pb-12">
            {/* Ambient Background Glow Accents */}
            <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#00f2fe]/10 blur-[130px]" />
            <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#4facfe]/10 blur-[130px]" />

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* ================= SECTION HEADER ================= */}
                <div className="mb-12 max-w-3xl space-y-3">
                    <div className="inline-flex items-center space-x-2 rounded-full border border-[#00f2fe]/30 bg-[#00f2fe]/10 px-3.5 py-1 font-mono text-xs text-[#00f2fe]">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span className="tracking-wider">INITIATE CONNECTION</span>
                    </div>

                    <h2 className={`text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl transition-colors duration-300 ${
                        isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                        Let's Build <span className="bg-gradient-to-r from-[#00f2fe] via-[#22d3ee] to-[#4facfe] bg-clip-text text-transparent">Together.</span>
                    </h2>

                    <p className={`text-sm leading-relaxed sm:text-base transition-colors duration-300 ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                        Have a project inquiry, contract opportunity, or innovative product idea?
                        Select a category below or drop a transmission directly into my inbox.
                    </p>
                </div>

                {/* ================= MAIN INTERACTIVE GRID (EQUAL WIDTH & HEIGHT) ================= */}
                <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">

                    {/* ================= CARD 1 (LEFT): COLLABORATION ASSURANCE ================= */}
                    <div className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 backdrop-blur-xl shadow-2xl sm:p-8 transition-all duration-300 ${
                        isDark ? 'border-white/10 bg-[#070b12]/85 text-white' : 'border-slate-200/90 bg-white/95 text-slate-800 shadow-xl'
                    }`}>
                        {/* Top Accent Shimmer Line */}
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe]/70 to-transparent" />

                        {/* Tech Corner Accents */}
                        <div className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l-2 border-t-2 border-[#00f2fe]/40" />
                        <div className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r-2 border-t-2 border-[#4facfe]/40" />
                        <div className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b-2 border-l-2 border-[#00f2fe]/30" />
                        <div className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b-2 border-r-2 border-[#4facfe]/30" />

                        {/* Top Content */}
                        <div className="space-y-6">
                            {/* Header & Status Indicator */}
                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00f2fe]">
                                        DIRECT CHANNELS
                                    </span>
                                    <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                                        <span className="relative flex h-2 w-2">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                                        </span>
                                        ONLINE &bull; ACCEPTING
                                    </span>
                                </div>

                                <h3 className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                    Ready to collaborate?
                                </h3>
                                <p className={`mt-2 text-xs leading-relaxed sm:text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                    Whether you need an end-to-end web system, performance optimization,
                                    or full-stack engineering, I'm here to bring high technical standards to your team.
                                </p>
                            </div>

                            {/* Collaboration Guarantees */}
                            <div className={`space-y-2.5 rounded-xl border p-4 font-mono text-xs ${
                                isDark ? 'border-white/5 bg-white/[0.02] text-slate-300' : 'border-slate-200 bg-slate-50 text-slate-700'
                            }`}>
                                <div className="flex items-center gap-2.5">
                                    <Zap className="h-4 w-4 shrink-0 text-[#00f2fe]" />
                                    <span>Response Time: <strong className={isDark ? 'text-white' : 'text-slate-900'}>&lt; 24 Hours</strong></span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <Clock className="h-4 w-4 shrink-0 text-[#4facfe]" />
                                    <span>Timezone: <strong className={isDark ? 'text-white' : 'text-slate-900'}>IST (UTC+5:30) &bull; Remote Worldwide</strong></span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>Commitment: <strong className={isDark ? 'text-white' : 'text-slate-900'}>Clean Code &bull; Fast Delivery</strong></span>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Content (Email + Socials) */}
                        <div className="mt-6 space-y-4">
                            {/* Direct Copy Email Bar */}
                            <div className="space-y-1.5">
                                <span className="block font-mono text-[9px] uppercase tracking-widest text-slate-500">
                                    INSTANT CONTACT
                                </span>
                                <div className={`group/email flex items-center justify-between gap-3 rounded-xl border p-3 transition-all duration-300 hover:border-[#00f2fe]/40 ${
                                    isDark ? 'border-white/10 bg-white/[0.025] hover:bg-[#00f2fe]/5' : 'border-slate-200 bg-slate-50 hover:bg-cyan-50'
                                }`}>
                                    <div className="flex min-w-0 items-center space-x-3 truncate">
                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#00f2fe]">
                                            <Mail className="h-4 w-4" />
                                        </div>
                                        <span className={`truncate font-mono text-xs transition-colors ${
                                            isDark ? 'text-slate-200 group-hover/email:text-white' : 'text-slate-700 group-hover/email:text-slate-900'
                                        }`}>
                                            {contactDetails.email}
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleCopyEmail}
                                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-[#00f2fe]/40 hover:text-[#00f2fe]"
                                        title="Copy Email"
                                    >
                                        {copied ? (
                                            <Check className="h-4 w-4 text-emerald-400" />
                                        ) : (
                                            <Copy className="h-3.5 w-3.5" />
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ================= CARD 2 (RIGHT): INTERACTIVE FORM CARD ================= */}
                    <div className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 backdrop-blur-xl shadow-2xl sm:p-8 transition-all duration-300 ${
                        isDark ? 'border-white/10 bg-[#070b12]/85 text-white' : 'border-slate-200/90 bg-white/95 text-slate-800 shadow-xl'
                    }`}>
                        {/* Top Ambient Glow Line */}
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe]/60 to-transparent" />

                        {/* Tech Corner Accents */}
                        <div className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l-2 border-t-2 border-[#00f2fe]/40" />
                        <div className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r-2 border-t-2 border-[#4facfe]/40" />
                        <div className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b-2 border-l-2 border-[#00f2fe]/30" />
                        <div className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b-2 border-r-2 border-[#4facfe]/30" />

                        <div>
                            {/* Card Header */}
                            <div className="mb-6 flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00f2fe]/30 bg-[#00f2fe]/10 text-[#00f2fe]">
                                        <MessageSquare className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <h3 className={`text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                            Transmit Message
                                        </h3>
                                        <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                                            DIRECT DISPATCH
                                        </span>
                                    </div>
                                </div>
                                <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-slate-500">
                                    <Terminal className="h-3 w-3 text-[#00f2fe]" />
                                    PORT 443 &bull; ENCRYPTED
                                </span>
                            </div>

                            {/* Project / Purpose Selector Pills */}
                            <div className="mb-6 space-y-2">
                                <label className={`block font-mono text-[10px] uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                    SELECT INQUIRY CLASSIFICATION
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {projectTypes.map((type) => {
                                        const isSelected = selectedType === type;
                                        return (
                                            <button
                                                key={type}
                                                type="button"
                                                onClick={() => setSelectedType(type)}
                                                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-all duration-200 cursor-pointer ${
                                                    isSelected
                                                        ? 'border border-[#00f2fe] bg-[#00f2fe]/15 text-[#00f2fe] shadow-[0_0_12px_rgba(0,242,254,0.25)] font-semibold'
                                                        : isDark
                                                            ? 'border border-white/5 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
                                                            : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                                                }`}
                                            >
                                                {isSelected ? '● ' : '+ '}
                                                {type}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Input Fields Form */}
                        <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between space-y-4">
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="space-y-1.5">
                                        <label className={`block font-mono text-[10px] uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                            YOUR NAME
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. Alex Vance"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className={`w-full rounded-xl border px-4 py-3 text-sm transition-all duration-300 focus:outline-none focus:ring-1 ${
                                                isDark
                                                    ? 'border-white/10 bg-white/5 text-white placeholder-slate-500 focus:border-[#00f2fe] focus:bg-[#00f2fe]/[0.02] focus:ring-[#00f2fe]'
                                                    : 'border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 focus:border-cyan-600 focus:bg-white focus:ring-cyan-600'
                                            }`}
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className={`block font-mono text-[10px] uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                            YOUR EMAIL
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            placeholder="alex@domain.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className={`w-full rounded-xl border px-4 py-3 text-sm transition-all duration-300 focus:outline-none focus:ring-1 ${
                                                isDark
                                                    ? 'border-white/10 bg-white/5 text-white placeholder-slate-500 focus:border-[#00f2fe] focus:bg-[#00f2fe]/[0.02] focus:ring-[#00f2fe]'
                                                    : 'border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 focus:border-cyan-600 focus:bg-white focus:ring-cyan-600'
                                            }`}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <label className={`block font-mono text-[10px] uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                            YOUR MESSAGE
                                        </label>
                                        <span className="font-mono text-[9px] text-slate-500">
                                            {formData.message.length} CHARS
                                        </span>
                                    </div>
                                    <textarea
                                        required
                                        rows="4"
                                        placeholder={`Details about your ${selectedType.toLowerCase()} idea, timeline, or requirements...`}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className={`w-full resize-none rounded-xl border px-4 py-3 text-sm transition-all duration-300 focus:outline-none focus:ring-1 ${
                                            isDark
                                                ? 'border-white/10 bg-white/5 text-white placeholder-slate-500 focus:border-[#00f2fe] focus:bg-[#00f2fe]/[0.02] focus:ring-[#00f2fe]'
                                                : 'border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 focus:border-cyan-600 focus:bg-white focus:ring-cyan-600'
                                        }`}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={submitted}
                                className="group/btn relative mt-2 flex w-full cursor-pointer items-center justify-center space-x-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#00f2fe] to-[#4facfe] px-6 py-3.5 text-sm font-bold tracking-wide text-[#05080e] shadow-[0_0_20px_rgba(0,242,254,0.35)] transition-all duration-300 hover:from-[#22d3ee] hover:to-[#38bdf8] hover:shadow-[0_0_30px_rgba(0,242,254,0.55)] active:scale-[0.99] disabled:opacity-80"
                            >
                                {submitted ? (
                                    <>
                                        <CheckCircle2 className="h-4 w-4 text-emerald-950 animate-bounce" />
                                        <span>Dispatching Mail Client...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Dispatch Transmission</span>
                                        <Send className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default Contact;
