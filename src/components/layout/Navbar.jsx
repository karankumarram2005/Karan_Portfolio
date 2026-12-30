import { useState, useEffect } from 'react';
import { Menu, Terminal, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [logoText, setLogoText] = useState('');
    const [activeSection, setActiveSection] = useState('#home');
    const { toggleTheme, isDark } = useTheme();

    // Production-grade smooth looping Typewriter Sequence for the Brand logo signature
    useEffect(() => {
        const fullText = 'KARAN';
        let index = 0;
        let isDeleting = false;
        let timeoutId = null;

        const type = () => {
            if (!isDeleting) {
                setLogoText(fullText.substring(0, index + 1));
                index++;

                if (index === fullText.length) {
                    isDeleting = true;
                    timeoutId = setTimeout(type, 3000);
                    return;
                }
                timeoutId = setTimeout(type, 200);
            } else {
                setLogoText(fullText.substring(0, index - 1));
                index--;

                if (index === 0) {
                    isDeleting = false;
                    timeoutId = setTimeout(type, 500);
                    return;
                }
                timeoutId = setTimeout(type, 100);
            }
        };

        type();

        return () => clearTimeout(timeoutId);
    }, []);

    // IntersectionObserver to detect which section is currently active in the viewport
    useEffect(() => {
        const sections = ['home', 'skills', 'services', 'terminal', 'projects', 'contact'];

        const observerOptions = {
            root: null,
            rootMargin: '-35% 0px -55% 0px',
            threshold: 0,
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(`#${entry.target.id}`);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        sections.forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        const handleScroll = () => {
            if (window.scrollY < 120) {
                setActiveSection('#home');
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Smooth scroll handler function with vertical centering for Terminal section
    // Smooth scroll handler function with custom alignment for Hero & Terminal
    const handleNavClick = (e, targetId) => {
        e.preventDefault();
        const elementId = targetId.replace('#', '');
        const targetElement = document.getElementById(elementId);

        if (targetElement) {
            // Center-align both Home (Hero) and Terminal sections vertically
            if (elementId === 'home' || elementId === 'terminal') {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            setActiveSection(targetId);
        }
        setIsOpen(false);
    };

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Skills', href: '#skills' },
        { name: 'Services', href: '#services' },
        { name: 'Terminal', href: '#terminal' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-all duration-300 ${
            isDark
                ? 'bg-[#0a0e17]/80 border-white/5 text-gray-100'
                : 'bg-white/80 border-slate-200/80 text-slate-800 shadow-sm'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-14 sm:h-16">

                    {/* Brand Logo Container */}
                    <div
                        onClick={(e) => handleNavClick(e, '#home')}
                        className="flex-shrink-0 flex items-center space-x-2 group cursor-pointer select-none"
                    >
                        <Terminal className="h-5 w-5 text-[#00f2fe] drop-shadow-[0_0_8px_rgba(0,242,254,0.8)] transition-transform group-hover:rotate-12" />
                        <span className="font-mono font-bold tracking-wider text-lg sm:text-xl">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2fe] to-[#4facfe]">
                                DEV
                            </span>
                            <span className="text-[#00f2fe] font-extrabold">.</span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2fe] to-[#4facfe]">
                                {logoText}
                            </span>
                            <span className="text-[#00f2fe] animate-pulse font-extrabold ml-0.5">_</span>
                        </span>
                    </div>

                    {/* Desktop Navigation Links + Theme Toggle */}
                    <div className="hidden md:flex items-center space-x-8 text-sm font-sans font-medium tracking-wide">
                        {navLinks.map((link, idx) => {
                            const isActive = activeSection === link.href;
                            return (
                                <a
                                    key={idx}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className={`group relative py-2 transition-colors duration-200 cursor-pointer ${
                                        isActive
                                            ? isDark
                                                ? 'text-[#00f2fe] drop-shadow-[0_0_8px_rgba(0,242,254,0.3)]'
                                                : 'text-cyan-600 font-semibold drop-shadow-[0_0_6px_rgba(8,145,178,0.2)]'
                                            : isDark
                                                ? 'text-gray-300 hover:text-[#00f2fe]'
                                                : 'text-slate-600 hover:text-cyan-600'
                                    }`}
                                >
                                    {link.name}
                                    {/* Active/Hover Fluid Underline */}
                                    <span
                                        className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#00f2fe] to-[#4facfe] transition-all duration-300 ease-out ${
                                            isActive ? 'w-full' : 'w-0 group-hover:w-full'
                                        }`}
                                    />
                                </a>
                            );
                        })}

                        {/* Theme Toggle Button (Desktop) */}
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label="Toggle Theme"
                            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                            className={`w-10 h-10 rounded-xl transition-all duration-300 cursor-pointer flex items-center justify-center focus:outline-none group/theme border ${
                                isDark
                                    ? 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20'
                                    : 'bg-slate-100 hover:bg-slate-200/80 border-slate-200 hover:border-slate-300'
                            }`}
                        >
                            {isDark ? (
                                <Sun className="h-5 w-5 text-[#00f2fe] drop-shadow-[0_0_8px_rgba(0,242,254,0.7)] transition-all duration-300 group-hover/theme:rotate-45 group-hover/theme:scale-110" />
                            ) : (
                                <Moon className="h-5 w-5 text-cyan-600 drop-shadow-[0_0_8px_rgba(8,145,178,0.4)] transition-all duration-300 group-hover/theme:-rotate-12 group-hover/theme:scale-110" />
                            )}
                        </button>
                    </div>

                    {/* Mobile Header Controls: Unified Pill Capsule [ Theme | Menu ] */}
                    <div
                        className={`flex md:hidden items-center p-0.5 rounded-xl border backdrop-blur-md transition-all duration-300 ${
                            isDark
                                ? 'bg-white/[0.04] border-white/10'
                                : 'bg-slate-100/90 border-slate-200 shadow-xs'
                        }`}
                    >
                        {/* Theme Toggle Button */}
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label="Toggle Theme"
                            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                            className="w-9 h-9 rounded-lg bg-transparent hover:bg-transparent border-0 outline-none transition-transform duration-200 active:scale-90 cursor-pointer flex items-center justify-center focus:outline-none"
                        >
                            {isDark ? (
                                <Sun className="h-[18px] w-[18px] text-[#00f2fe] drop-shadow-[0_0_8px_rgba(0,242,254,0.7)]" />
                            ) : (
                                <Moon className="h-[18px] w-[18px] text-cyan-600 drop-shadow-[0_0_8px_rgba(8,145,178,0.4)]" />
                            )}
                        </button>

                        {/* Subtle Vertical Divider */}
                        <div
                            className={`w-[1px] h-4 mx-0.5 transition-colors duration-300 ${
                                isDark ? 'bg-white/15' : 'bg-slate-300'
                            }`}
                        />

                        {/* Mobile Menu Hamburger Button */}
                        <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            className={`w-9 h-9 rounded-lg bg-transparent hover:bg-transparent border-0 outline-none transition-all duration-200 active:scale-90 focus:outline-none cursor-pointer flex items-center justify-center ${
                                isDark
                                    ? 'text-[#00f2fe]'
                                    : 'text-cyan-600'
                            }`}
                            aria-label="Toggle Menu"
                        >
                            {isOpen ? (
                                <X className="h-[18px] w-[18px] transition-transform duration-200 rotate-90" />
                            ) : (
                                <Menu className="h-[18px] w-[18px] transition-transform duration-200" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Drawer Panel Overlay */}
            <div
                className={`md:hidden absolute top-16 left-0 w-full backdrop-blur-lg border-b transition-all duration-300 ease-in-out origin-top ${
                    isDark
                        ? 'bg-[#0a0e17]/95 border-white/5'
                        : 'bg-white/95 border-slate-200 shadow-xl'
                } ${isOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-0 pointer-events-none'}`}
            >
                <div className="px-4 pt-4 pb-6 space-y-3 font-sans font-medium text-center">
                    {navLinks.map((link, idx) => {
                        const isActive = activeSection === link.href;
                        return (
                            <a
                                key={idx}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className={`block py-3 text-base rounded-xl transition-all duration-200 cursor-pointer ${
                                    isActive
                                        ? isDark
                                            ? 'text-[#00f2fe] bg-cyan-500/10 font-bold'
                                            : 'text-cyan-600 bg-cyan-50 font-bold'
                                        : isDark
                                            ? 'text-gray-400 hover:text-[#00f2fe] hover:bg-white/5'
                                            : 'text-slate-600 hover:text-cyan-600 hover:bg-slate-100'
                                }`}
                            >
                                {link.name}
                            </a>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;