import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

function CustomCursor() {
    const dotRef = useRef(null);
    const ringRef = useRef(null);
    const { isDark } = useTheme();

    // Track mouse coordinates
    const mouse = useRef({ x: -100, y: -100 });
    // Track interpolated ring coordinates for smooth trailing
    const ringPos = useRef({ x: -100, y: -100 });

    // State for cursor variants
    const [cursorState, setCursorState] = useState('default'); // 'default' | 'hover' | 'project'
    const [isEnabled] = useState(() => {
        if (typeof window === 'undefined') return false;
        return !window.matchMedia('(pointer: coarse)').matches && window.innerWidth >= 1024;
    });

    useEffect(() => {
        if (!isEnabled) return;

        // Hide standard browser cursor globally on desktop pointer devices only
        document.body.style.cursor = 'none';

        const handleMouseMove = (e) => {
            mouse.current.x = e.clientX;
            mouse.current.y = e.clientY;

            // The dot snaps instantly for precise feedback
            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            }
        };

        // Global Hover Event Listeners using Event Delegation
        const handleMouseOver = (e) => {
            const target = e.target;

            // Check if hovering over project elements
            if (target.closest('[data-cursor="project"]')) {
                setCursorState('project');
            }
            // Check if hovering over general interactive elements
            else if (
                target.closest('a') ||
                target.closest('button') ||
                target.closest('[role="button"]') ||
                target.closest('nav')
            ) {
                setCursorState('hover');
            } else {
                setCursorState('default');
            }
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        window.addEventListener('mouseover', handleMouseOver, { passive: true });

        // Easing loop using requestAnimationFrame
        let animationFrameId;

        const renderLoop = () => {
            // Linear Interpolation (LERP) formula: current + (target - current) * factor
            const easeFactor = 0.15;

            ringPos.current.x += (mouse.current.x - ringPos.current.x) * easeFactor;
            ringPos.current.y += (mouse.current.y - ringPos.current.y) * easeFactor;

            if (ringRef.current) {
                ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
            }

            animationFrameId = requestAnimationFrame(renderLoop);
        };

        animationFrameId = requestAnimationFrame(renderLoop);

        // Cleanup listeners and restore core styles on unmount
        return () => {
            document.body.style.cursor = 'auto';
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseover', handleMouseOver);
            cancelAnimationFrame(animationFrameId);
        };
    }, [isEnabled]);

    if (!isEnabled) return null;

    // Determine tail-ring scales based on state and active theme
    const ringStyles = {
        default: isDark
            ? 'w-8 h-8 -mt-4 -ml-4 border border-[#00f2fe]/40'
            : 'w-8 h-8 -mt-4 -ml-4 border border-cyan-600/50',
        hover: isDark
            ? 'w-10 h-10 -mt-7 -ml-7 border border-[#4facfe] bg-[#00f2fe]/5 scale-110'
            : 'w-10 h-10 -mt-7 -ml-7 border border-cyan-600 bg-cyan-500/10 scale-110',
        project: isDark
            ? 'w-16 h-16 -mt-8 -ml-8 border-2 border-dashed border-[#00f2fe] bg-[#00f2fe]/10'
            : 'w-16 h-16 -mt-8 -ml-8 border-2 border-dashed border-cyan-600 bg-cyan-500/15'
    };

    return (
        <div className="hidden lg:block fixed inset-0 pointer-events-none z-[9999]">
            {/* 1. Precise Interactive Core Dot */}
            <div
                ref={dotRef}
                className={`absolute top-0 left-0 w-1.5 h-1.5 -mt-0.75 -ml-0.75 rounded-full transition-all duration-200 ease-out flex items-center justify-center will-change-transform ${
                    isDark
                        ? 'bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]'
                        : 'bg-slate-900 shadow-[0_0_8px_rgba(2,132,199,0.5)]'
                }`}
                style={{
                    transform: 'translate3d(-100px, -100px, 0)',
                    width: cursorState === 'hover' ? '8px' : cursorState === 'project' ? '0px' : '6px',
                    height: cursorState === 'hover' ? '8px' : cursorState === 'project' ? '0px' : '6px',
                }}
            />

            {/* 2. Fluid Trailing Ring with SVG '+' Injector */}
            <div
                ref={ringRef}
                className={`absolute top-0 left-0 rounded-full pointer-events-none will-change-transform transition-all duration-300 ease-out flex items-center justify-center ${ringStyles[cursorState]}`}
            >
                {/* Render a beautiful clean plus vector only during project preview states */}
                {cursorState === 'project' && (
                    <svg
                        className={`w-4 h-4 animate-fade-in ${isDark ? 'text-[#00f2fe]' : 'text-cyan-600'}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                )}
            </div>
        </div>
    );
}

export default CustomCursor;