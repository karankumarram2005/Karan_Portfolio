import React, { useState, useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';

const ScrollToTop = ({ isDark = true }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const timeoutRef = useRef(null);

    // SVG Circle geometry
    const size = 48;
    const strokeWidth = 3;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? Math.min(Math.max((scrollTop / docHeight) * 100, 0), 100) : 0;

            setScrollProgress(progress);

            // Top par ho to hide rakho, niche scroll karne par show karo
            if (scrollTop > 100) {
                setIsVisible(true);

                // Pehle wala timer clear karke naya start karo
                if (timeoutRef.current) clearTimeout(timeoutRef.current);

                // 1.2 seconds tak scroll na ho to silent (hide) kar do
                timeoutRef.current = setTimeout(() => {
                    setIsVisible(false);
                }, 1200);
            } else {
                setIsVisible(false);
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-md transition-all duration-500 ${isVisible
                ? 'translate-y-0 scale-100 opacity-100 pointer-events-auto'
                : 'translate-y-4 scale-90 opacity-0 pointer-events-none'
                } ${isDark
                    ? 'bg-[#0a0f1c]/80 text-[#00f2fe] shadow-[0_0_20px_rgba(0,242,254,0.2)] hover:shadow-[0_0_28px_rgba(0,242,254,0.45)]'
                    : 'bg-white/85 text-cyan-600 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35'
                } hover:scale-110 active:scale-95`}
        >
            {/* Progress Ring SVG */}
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="absolute inset-0 -rotate-90"
            >
                <defs>
                    <linearGradient id="scrollProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={isDark ? '#00f2fe' : '#0891b2'} />
                        <stop offset="100%" stopColor={isDark ? '#4facfe' : '#2563eb'} />
                    </linearGradient>
                </defs>

                {/* Faint Background Track */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(148,163,184,0.25)'}
                    strokeWidth={strokeWidth}
                />

                {/* Colorful Progress Border */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="url(#scrollProgressGrad)"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-[stroke-dashoffset] duration-150 ease-out"
                />
            </svg>

            {/* Up Arrow Icon */}
            <ArrowUp className="relative z-10 h-5 w-5" />
        </button>
    );
};

export default ScrollToTop;