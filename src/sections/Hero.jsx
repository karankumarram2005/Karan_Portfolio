import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Eye, FileText, Download, X } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaInstagram, FaFacebookF } from 'react-icons/fa';
import { useTypewriter } from '../hooks/useTypewriter';
import profileImg from '../assets/karan_image.png';
import { useTheme } from '../context/ThemeContext';
import { createPortal } from 'react-dom';


function Hero() {
    const canvasRef = useRef(null);
    const { isDark } = useTheme();
    const isDarkRef = useRef(isDark);
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    const resumeUrl = "/Karan_Kumar_Ram_Resume.pdf";

    useEffect(() => {
        isDarkRef.current = isDark;
    }, [isDark]);

    // Dynamic typing loop for the sub-headline specializations
    const techTitle = useTypewriter(
        [
            'Clean Code. Pure Performance.',
            'Architecture Meets Art.',
            'Simplicity In Every Line.',
            'Pixels With Purpose.',
            'Engineered For Scale.'
        ],
        100,
        60,
        2200
    );

    // State for managing interactive 3D Bend/Tilt
    const [tiltStyle, setTiltStyle] = useState({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)' });

    const handleMouseMove = (e) => {
        const card = e.currentTarget;
        const box = card.getBoundingClientRect();
        const x = e.clientX - box.left - box.width / 2;
        const y = e.clientY - box.top - box.height / 2;

        // Calculate tilt angles based on cursor position (max 15 degrees)
        const rotateY = (x / (box.width / 2)) * 15;
        const rotateX = -(y / (box.height / 2)) * 15;

        setTiltStyle({
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`,
            transition: 'transform 0.1s ease-out'
        });
    };

    const handleMouseLeave = () => {
        // Smoothly reset position when cursor leaves the hexagon
        setTiltStyle({
            transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
            transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)'
        });
    }; // <--- Fixed: Properly closed handleMouseLeave here!

    // Dynamic Canvas Particle Network with Connection Wires (Viewport-Aware & Battery Optimized)
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let particles = [];
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
        const particleCount = isMobile ? 25 : 50;
        let isVisible = true;
        let isRunning = false;

        // Debounced canvas resizing to prevent scroll/resize lag
        let resizeTimeout;
        const resizeCanvas = () => {
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = canvas.offsetHeight;
        };

        const handleResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(resizeCanvas, 150);
        };

        resizeCanvas();
        window.addEventListener('resize', handleResize, { passive: true });

        // Particle Class definition
        class Particle {
            constructor() {
                this.x = Math.random() * (canvas.width || window.innerWidth);
                this.y = Math.random() * (canvas.height || 600);
                this.size = Math.random() * 3 + 1.5;
                this.speedX = (Math.random() - 0.5) * 0.4; // Soft horizontal speed
                this.speedY = (Math.random() - 0.5) * 0.4; // Soft vertical speed
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Bounce from screen boundaries
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }

            draw() {
                ctx.fillStyle = isDarkRef.current ? 'rgba(0, 242, 254, 0.4)' : 'rgba(2, 132, 199, 0.35)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Initialize particle array
        const init = () => {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        };
        init();

        // Animation Loop: Calculating distance and rendering connected wires
        const animate = () => {
            if (!isVisible) {
                isRunning = false;
                return;
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Update & draw particles
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }

            // Draw connection lines between nearby nodes
            const maxDist = isMobile ? 120 : 160;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    // Connect with wire if close enough
                    if (distance < maxDist) {
                        const opacity = (1 - distance / maxDist) * 0.22;
                        ctx.strokeStyle = isDarkRef.current ? `rgba(0, 242, 254, ${opacity})` : `rgba(2, 132, 199, ${opacity * 1.3})`;
                        ctx.lineWidth = 1.2;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        const startLoop = () => {
            if (!isRunning) {
                isRunning = true;
                animationFrameId = requestAnimationFrame(animate);
            }
        };

        const stopLoop = () => {
            isRunning = false;
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };

        // Pause animation when Hero canvas is scrolled off-screen (saves battery/GPU)
        let observer;
        if ('IntersectionObserver' in window) {
            observer = new IntersectionObserver(
                ([entry]) => {
                    isVisible = entry.isIntersecting;
                    if (isVisible) {
                        startLoop();
                    } else {
                        stopLoop();
                    }
                },
                { threshold: 0.05 }
            );
            observer.observe(canvas);
        } else {
            startLoop();
        }

        return () => {
            clearTimeout(resizeTimeout);
            window.removeEventListener('resize', handleResize);
            if (observer) observer.disconnect();
            stopLoop();
        };
    }, []);

    return (
        <section
            id="home"
            className={`relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] min-h-[100vh] flex items-center justify-center overflow-hidden border-none outline-none select-none -mb-[1.5px] transition-colors duration-300 ${isDark ? 'bg-[#070a12]' : 'bg-[#f1f5f9]'
                }`}
            style={{ borderBottom: 'none', boxShadow: 'none' }}
        >

            {/* BACKGROUND LAYER 1: Ambient soft light cyan glow spots spreading edge-to-edge */}
            <div className="absolute inset-0 z-0 pointer-events-none w-full h-full">
                {/* Cyan ambient circle top-left */}
                <div className={`absolute -top-10 left-10 w-96 h-96 rounded-full blur-[120px] transition-colors duration-300 ${isDark ? 'bg-cyan-500/10' : 'bg-cyan-400/20'
                    }`} />
                {/* Soft cyan gradient sweep from bottom-right */}
                <div className={`absolute bottom-0 right-10 w-[500px] h-[500px] rounded-full blur-[150px] transition-colors duration-300 ${isDark ? 'bg-[#00f2fe]/5' : 'bg-sky-400/15'
                    }`} />

                <div className={`absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t transition-colors duration-300 ${isDark
                    ? 'from-[#0a0e17] via-[#070a12]/50 to-transparent'
                    : 'from-[#f8fafc] via-[#f1f5f9]/60 to-transparent'
                    }`} />
            </div>

            {/* BACKGROUND LAYER 2: HTML5 Canvas for connected floating wire nodes covering entire screen */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-80"
            />

            {/* FOREGROUND CONTENT CONTAINER */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8 md:py-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

                {/* LEFT PANEL: CONTENT & CALLS TO ACTION */}
                <div className="space-y-4 text-left order-1 md:order-1 pt-4 md:pt-0">

                    {/* Subtle Accent Tag */}
                    <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase transition-colors duration-300 ${isDark
                        ? 'bg-white/5 border border-white/10 text-[#00f2fe]'
                        : 'bg-cyan-50 border border-cyan-200 text-cyan-700 shadow-sm'
                        }`}>
                        <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f2fe] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f2fe]"></span>
                        </span>
                        <span>Available For Hire</span>
                    </div>

                    {/* Main Typography Header Block */}
                    <div className="md:space-y-2 max-w-4xl mx-auto">

                        {/* Main Heading: High-Impact Name */}
                        <h1 className={`text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text select-none transition-all duration-300 ${isDark
                            ? 'bg-gradient-to-r from-white via-[#36a9af] to-[#2467a1] drop-shadow-[0_0_20px_rgba(0,242,254,0.3)]'
                            : 'bg-gradient-to-r from-slate-900 via-cyan-800 to-sky-700'
                            }`}>
                            Hi, I'm Karan
                        </h1>

                        {/* Subtitle: Muted Tech Role */}
                        <div className="inline-block mt-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(6,182,212,0.15)] select-none animate-pulse">
                            <h3 className="text-cyan-400 font-mono text-xs sm:text-sm md:text-base font-bold tracking-widest uppercase">
                                Full Stack Developer
                            </h3>
                        </div>

                        {/* Typewriter Row */}
                        <div className="h-12 flex items-center justify-start mt-2">
                            <div className={`flex items-center justify-center w-full max-w-max px-4 py-1.5 rounded-lg font-mono transition-colors duration-300 ${isDark
                                ? 'bg-white/[0.02] border border-white/5 text-gray-100'
                                : 'bg-white border border-slate-200 text-slate-800 shadow-sm'
                                }`}>
                                <h6 className="inline-flex items-center text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl font-bold select-none tracking-wide whitespace-nowrap">
                                    <span className="text-cyan-400 font-extrabold select-none mr-2">
                                        &lt;
                                    </span>

                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#00f2fe] to-[#4facfe] text-center px-0.5">
                                        {techTitle}
                                    </span>

                                    <span className="text-[#00f2fe] animate-pulse font-extrabold mx-0.5">
                                        |
                                    </span>

                                    <span className="text-cyan-400 font-extrabold select-none ml-2">
                                        /&gt;
                                    </span>
                                </h6>
                            </div>
                        </div>
                    </div>

                    {/* Muted Silver Body Text Description */}
                    <p className={`text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-sans mt-4 sm:mt-2 transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-slate-600'
                        }`}>
                        Full Stack Developer specializing in building secure, scalable, and high-performance applications. I bridge the gap between polished React frontends and clean backend APIs, turning complex engineering challenges into seamless, user-friendly digital products.
                    </p>

                    {/* Premium Glowing Action Buttons */}

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        {/* Let's Connect */}
                        <a
                            href="#contact"
                            className="px-6 py-3 rounded-full text-sm tracking-wide
        bg-gradient-to-r from-[#00f2fe] to-[#4facfe]
        text-[#0a0e17] font-bold
        shadow-[0_0_15px_rgba(0,242,254,0.4)]
        hover:shadow-[0_0_25px_rgba(0,242,254,0.7)]
        hover:scale-105 transition-all duration-300
        flex items-center gap-2"
                        >
                            <span>Let's Connect</span>
                            <ArrowUpRight className="h-4 w-4" />
                        </a>

                        {/* Preview Resume */}
                        <button
                            onClick={() => setIsResumeOpen(true)}
                            className={`flex items-center gap-2 rounded-xl border px-5 py-2.5 cursor-pointer font-medium transition-all duration-300 ${isDark
                                ? 'border-[#00f2fe]/40 bg-[#00f2fe]/10 text-[#00f2fe] hover:bg-[#00f2fe]/20 hover:shadow-[0_0_15px_rgba(0,242,254,0.25)]'
                                : 'border-cyan-500/40 bg-cyan-50 text-cyan-700 hover:bg-cyan-100'
                                }`}
                        >
                            <Eye className="h-4 w-4" />
                            Preview Resume
                        </button>
                    </div>



                    {/* Glowing Social Media Button Container */}
                    <div className="flex items-center space-x-3 sm:space-x-4 pt-4">
                        {[
                            {
                                icon: <FaGithub className="h-5 w-5" />,
                                url: "https://github.com/karankumarram2005",
                                label: "GitHub"
                            },
                            {
                                icon: <FaLinkedinIn className="h-5 w-5" />,
                                url: "https://www.linkedin.com/in/karan-kumar-ram-b6b68338b/",
                                label: "LinkedIn"
                            },
                            {
                                icon: <FaInstagram className="h-5 w-5" />,
                                url: "https://www.instagram.com/karankaushal581/",
                                label: "Instagram"
                            },
                            {
                                icon: <FaFacebookF className="h-5 w-5" />,
                                url: "https://www.facebook.com/profile.php?id=100094689143211",
                                label: "Facebook"
                            }
                        ].map((social, idx) => (
                            <a
                                key={idx}
                                href={social.url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={social.label}
                                className={`p-2.5 rounded-lg border transition-all duration-300 hover:-translate-y-1 ${isDark
                                    ? 'border-[#00f2fe]/35 bg-[#00f2fe]/5 text-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.1)] hover:border-[#00f2fe] hover:bg-[#00f2fe]/15 hover:text-white hover:shadow-[0_0_18px_rgba(0,242,254,0.35)]'
                                    : 'border-cyan-500/40 bg-cyan-50/70 text-cyan-700 shadow-sm hover:border-cyan-600 hover:bg-cyan-600 hover:text-white hover:shadow-md hover:shadow-cyan-500/20'
                                    }`}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>

                </div>

                {/* RIGHT PANEL: EXACT POINT-UP GEOMETRIC HEXAGON SYSTEM (WITH 3D TILT ON HOVER ONLY) */}
                <div className="order-2 md:order-2 flex justify-center items-center py-2 md:py-0">
                    <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[520px] lg:h-[520px] flex items-center justify-center select-none">

                        {/* LAYER 1: The Core Inline SVG Engine (Now listens to mouse events for precise hover) */}
                        <svg
                            className="w-[90%] h-[90%] overflow-visible cursor-pointer"
                            viewBox="0 0 200 200"
                            style={tiltStyle}
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                        >
                            <defs>
                                {/* Exact regular, point-up mathematical hexagon path */}
                                <polygon
                                    id="exact-hexagon"
                                    points="100,5 182.27,52.5 182.27,147.5 100,195 17.73,147.5 17.73,52.5"
                                />

                                {/* Dynamic Image Mask */}
                                <clipPath id="hexagon-mask">
                                    <use href="#exact-hexagon" />
                                </clipPath>

                                {/* Backdrop Spotlight Gradient */}
                                <radialGradient id="backlight-spot" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.7" />
                                    <stop offset="50%" stopColor="#00f2fe" stopOpacity="0.3" />
                                    <stop offset="100%" stopColor={isDark ? "#0a0e17" : "#f1f5f9"} stopOpacity="0" />
                                </radialGradient>
                            </defs>

                            {/* Group holding Masked Contents */}
                            <g clipPath="url(#hexagon-mask)">
                                {/* Dark Hexagon Base Shield */}
                                <rect width="200" height="200" fill={isDark ? "#0a0e17" : "#f1f5f9"} />

                                {/* Target Lighting Effect: The Backlight Spotlight Panel */}
                                <circle cx="100" cy="100" r="90" fill="url(#backlight-spot)" className="animate-pulse" style={{ animationDuration: '4s' }} />

                                {/* Profile Image Component */}
                                <image
                                    href={profileImg}
                                    x="20"
                                    y="18"
                                    width="180"
                                    height="180"
                                    preserveAspectRatio="xMidYMid slice"
                                />
                            </g>

                            {/* LAYER 2: Exact Glowing Neon Tube Border Overlay with Sharp Corner Vertices */}
                            <use
                                href="#exact-hexagon"
                                fill="none"
                                stroke={isDark ? "#00f2fe" : "#0284c7"}
                                strokeWidth="3"
                                strokeLinejoin="miter"
                                style={{
                                    filter: isDark
                                        ? 'drop-shadow(0px 0px 6px rgba(0, 242, 254, 0.8)) drop-shadow(0px 0px 2px rgba(255, 255, 255, 0.9))'
                                        : 'drop-shadow(0px 0px 6px rgba(2, 132, 199, 0.5))'
                                }}
                            />
                        </svg>

                        {/* Decorative Neon Pulse Nodes sitting directly on the exact geometric vertices */}
                        <div className="absolute top-[2.5%] w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_#00f2fe] pointer-events-none animate-ping"></div>
                        <div className="absolute top-[2.5%] w-1.5 h-1.5 rounded-full bg-[#00f2fe] shadow-[0_0_10px_#00f2fe] pointer-events-none"></div>

                    </div>
                </div>

            </div>
            {/* Resume Preview Modal */}
            {isResumeOpen && createPortal (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    onClick={() => setIsResumeOpen(false)}
                >
                    <div
                        className={`flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${isDark
                            ? 'border-white/10 bg-[#0a0f1c] text-white'
                            : 'border-slate-200 bg-white text-slate-900'
                            }`}
                        onClick={(e) => e.stopPropagation()} // Modal ke andar click karne par band na ho
                    >
                        {/* Modal Header */}
                        <div
                            className={`flex items-center justify-between border-b px-5 py-3.5 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-slate-50/80'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className={`flex h-9 w-9 items-center justify-center rounded-lg border ${isDark
                                        ? 'border-[#00f2fe]/30 bg-[#00f2fe]/10 text-[#00f2fe]'
                                        : 'border-cyan-500/30 bg-cyan-50 text-cyan-600'
                                        }`}
                                >
                                    <FileText className="h-4 w-4" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold leading-tight">Resume Preview</h3>
                                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                        Karan Kumar Ram — Full Stack Developer
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2.5">
                                <a
                                    href={resumeUrl}
                                    download="Karan_Kumar_Ram_Resume.pdf"
                                    className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${isDark
                                        ? 'bg-[#00f2fe] text-[#050810] hover:bg-[#4facfe]'
                                        : 'bg-cyan-500 text-white hover:bg-cyan-600'
                                        }`}
                                >
                                    <Download className="h-3.5 w-3.5" />
                                    Download
                                </a>

                                <button
                                    onClick={() => setIsResumeOpen(false)}
                                    aria-label="Close Preview"
                                    className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${isDark
                                        ? 'border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
                                        : 'border-slate-200 text-slate-500 hover:bg-slate-200/70 hover:text-slate-900'
                                        }`}
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        </div>

                        {/* PDF Viewer */}
                        <div className="flex-1 bg-slate-800">
                            <iframe
                                src={`${resumeUrl}#toolbar=1&navpanes=0`}
                                title="Resume Preview"
                                className="h-full w-full border-0"
                            />
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </section>
    );
}

export default Hero;