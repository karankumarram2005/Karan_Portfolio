import { ExternalLink, FolderOpen } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

function Projects() {
    const { isDark } = useTheme();
    const projectsData = [
        {
            title: "AetherVault",
            category: "Full Stack Development",
            desc: "A web-based file management system, it Developed a full-stack cloud storage platform inspired by Google Drive, supporting file and folder management. Implemented comprehensive authentication, including email/password login, signup, logout, email OTP verification, password hashing, protected routes, and user-specific file access etc..",
            tags: ["React.js", "vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "mongoose", "GridFS", "Resend", "zod"],
            gitFrontenedLink: "https://github.com/karankumarram2005/Aethervault-Client",
            gitBackendLink: "https://github.com/karankumarram2005/Aethervault-server",
            liveLink: "https://aethervault-client.vercel.app/",
            projectLink: "https://aethervault-client.vercel.app/",
            image: "/AetherVault_page.jpeg"
        },
        {
            title: "Interactive Digital Invitation",
            category: "Frontend UI Architecture",
            desc: "A highly customized web application built for seamless real-time event details. Features smooth typography layouts, premium responsive breakpoints, and elegant state-driven animation sheets.",
            tags: ["React.js", "Tailwind CSS", "Framer Motion"],
            gitLink: "https://github.com/karankumarram2005/Wedding_Invitation",
            liveLink: "https://br-marriage-invitation.netlify.app/",
            projectLink: "https://br-marriage-invitation.netlify.app/",
            image: "/MerriageInvitationPage.png"
        },
        {
            title: "Country Information Explorer",
            category: "API UI Integration",
            desc: "A dynamic data explorer that pulls geopolitical records via REST architecture. Includes lightning-fast search indexing, continent filtering modules, and rich data-visualization blocks.",
            tags: ["JavaScript", "HTML5", "CSS3", "REST APIs"],
            gitLink: "https://github.com/karankumarram2005/Country-Container",
            liveLink: "https://karankumarram2005.github.io/Country-Container/",
            projectLink: "https://karankumarram2005.github.io/Country-Container/",
            image: "/CountryPage.png"
        },
        {
            title: "DevPulse",
            category: "Developer Activity Dashboard",
            desc: "A developer activity dashboard that allows users to view the current status and activity of their GitHub and LeetCode accounts in one place.",
            tags: ["React", "Vite", "Axios", "Node.js", "Express", "MongoDB", "Mongoose"],
            gitLink: "https://github.com/karankumarram2005/Devpulse",
            liveLink: "https://devpulse-portfolio.netlify.app/",
            projectLink: "https://devpulse-portfolio.netlify.app/",
            image: "/DevPulsePage.png"
        },
        {
            title: "Birthday Surprise Webpage",
            category: "Interactive Frontend Experience",
            desc: "A personalized interactive birthday webpage designed to create a memorable digital surprise with engaging animations, responsive design, and a smooth user experience.",
            tags: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
            gitLink: "https://github.com/karankumarram2005/Birthday-Animation",
            liveLink: "https://karankumarram2005.github.io/Birthday-Animation/",
            projectLink: "https://karankumarram2005.github.io/Birthday-Animation/",
            image: "/BirthDayPage.png"
        },
        {
            title: "Expense Tracker",
            category: "Expense Management Application",
            desc: "A practical expense management application designed for shops to record, organize, filter, and monitor daily expenses with automatic total calculations.",
            tags: ["React", "Vite", "JavaScript", "HTML5", "CSS3"],
            gitLink: "https://github.com/karankumarram2005/Expense-tracker",
            liveLink: "https://karankumarram2005.github.io/Expense-tracker/",
            projectLink: "https://karankumarram2005.github.io/Expense-tracker/",
            image: "/ExpenseTrackerPage.png"
        }
    ];

    const handleProjectClick = (projectLink) => {
        if (projectLink && projectLink !== "#") {
            window.open(projectLink, "_blank", "noopener,noreferrer");
        }
    };

    return (
        <section id="projects" className={`w-full py-16 border-t transition-colors duration-300 ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
            <div className="max-w-7xl mx-auto">

                {/* Section Header */}
                <div className="text-left space-y-2 mb-10">
                    <h2 className="text-sm font-mono tracking-widest text-[#00f2fe] uppercase">
                        Selected Creations
                    </h2>
                    <h3 className={`text-2xl sm:text-3xl font-extrabold tracking-tight transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Production-Grade Case Studies
                    </h3>
                    <div className="w-12 h-[2px] bg-gradient-to-r from-[#00f2fe] to-[#4facfe] mt-2"></div>
                </div>

                {/* Showcase Cards List (Stacked vertically with alternating columns) */}
                <div className="space-y-10">
                    {projectsData.map((project, idx) => {
                        const isEven = idx % 2 === 0;

                        return (
                            <div
                                key={idx}
                                data-cursor="project"
                                onClick={() => handleProjectClick(project.projectLink)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        handleProjectClick(project.projectLink);
                                    }
                                }}
                                role={project.projectLink !== "#" ? "link" : undefined}
                                tabIndex={project.projectLink !== "#" ? 0 : undefined}
                                className={`group relative rounded-2xl border p-6 lg:p-8 transition-all duration-300 hover:border-[#008694] cursor-pointer ${isDark
                                    ? 'border-white/5 bg-[#070b12]/60 backdrop-blur-md hover:bg-white/[0.02]'
                                    : 'border-slate-200/90 bg-white/95 shadow-md hover:bg-white hover:shadow-lg'
                                    }`}
                                style={{
                                    '--project-shadow': 'inset 0 0 14px 2px rgba(0, 242, 254, 0.1), inset 0 0 4px 1px rgba(255, 255, 255, 0.1)'
                                }}
                            >
                                {/* Reflective Surface Overlay on Hover */}
                                <div
                                    className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0 mix-blend-screen"
                                    style={{ boxShadow: 'var(--project-shadow)' }}
                                />

                                {/* Accent Sync Indicator Line */}
                                <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-[#00f2fe] to-[#4facfe] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

                                {/* Grid Container (Split UI Screen & Details) */}
                                <div className={`relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${!isEven ? 'lg:flex-row-reverse' : ''
                                    }`}>

                                    {/* COLUMN 1: Project Preview Screen / Mockup */}
                                    <div className={`lg:col-span-6 w-full ${!isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                                        <div className={`relative w-full rounded-xl overflow-hidden border transition-colors duration-300 shadow-2xl ${isDark ? 'border-white/10 bg-[#0c121e] group-hover:border-[#00f2fe]/40' : 'border-slate-200 bg-slate-100 group-hover:border-cyan-500/50'
                                            }`}>
                                            {/* Window Browser Header Bar */}
                                            <div className={`flex items-center space-x-2 px-4 py-3 border-b ${isDark ? 'bg-[#0a0e17] text-[#00f2fe]/40 border-white/5' : 'bg-slate-100 text-cyan-700/60 border-slate-200'
                                                }`}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-globe h-5 w-5" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
                                                <span className={`text-[11px] font-mono truncate ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                                                    {project.liveLink !== "#" ? project.liveLink : project.title.toLowerCase().replace(/\s+/g, '-') + '.dev'}
                                                </span>
                                            </div>

                                            {/* Preview Content Block */}
                                            <div className="relative aspect-video w-full bg-[#05080e] overflow-hidden flex items-center justify-center">
                                                {project.image ? (
                                                    <img
                                                        src={project.image}
                                                        alt={project.title}
                                                        loading="lazy"
                                                        decoding="async"
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                ) : (
                                                    /* Dynamic Fallback Graphic if no image is supplied */
                                                    <div className="p-6 text-center space-y-2.5">
                                                        <div className="inline-flex p-3 rounded-2xl bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20 mb-1">
                                                            <FolderOpen className="w-8 h-8 stroke-[1.5]" />
                                                        </div>
                                                        <h5 className="font-mono text-sm text-gray-200 font-bold">{project.title}</h5>

                                                    </div>
                                                )}

                                                {/* Subtle UI Overlay Grid Lines */}
                                                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* COLUMN 2: Project Info & Actions */}
                                    <div className={`lg:col-span-6 space-y-5 flex flex-col justify-between ${!isEven ? 'lg:order-1' : 'lg:order-2'
                                        }`}>

                                        {/* Category Badge + Status */}
                                        <div className="flex flex-wrap items-center gap-2.5 text-[#00f2fe]">
                                            <div className="flex items-center space-x-1.5">
                                                <FolderOpen className="h-4 w-4 stroke-[1.5]" />
                                                <span className={`text-xs font-mono tracking-wider uppercase ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                                                    {project.category}
                                                </span>
                                            </div>
                                            {project.status && (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium text-amber-400 bg-amber-400/10 border border-amber-400/30">
                                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-ping" />
                                                    {project.status}
                                                </span>
                                            )}
                                        </div>

                                        {/* Title & Description */}
                                        <div className="space-y-3">
                                            <h4 className={`text-2xl font-bold tracking-wide transition-colors duration-300 ${isDark ? 'text-white group-hover:text-[#00f2fe]' : 'text-slate-900 group-hover:text-cyan-700'
                                                }`}>
                                                {project.title}
                                            </h4>
                                            <p className={`text-sm leading-relaxed transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-slate-600'
                                                }`}>
                                                {project.desc}
                                            </p>
                                        </div>

                                        {/* Tech Stack Tags (Highlighted on Card Hover) */}
                                        <div className="flex flex-wrap gap-2 pt-1">
                                            {project.tags.map((tag, tIdx) => (
                                                <span
                                                    key={tIdx}
                                                    className={`px-3 py-1 rounded-md text-xs font-mono select-none transition-all duration-300 ${isDark
                                                        ? 'bg-white/5 border border-white/10 text-gray-300 group-hover:border-[#00f2fe]/40 group-hover:text-[#00f2fe] group-hover:bg-[#00f2fe]/5'
                                                        : 'bg-slate-100 border border-slate-200 text-slate-700 group-hover:border-cyan-500/40 group-hover:text-cyan-700 group-hover:bg-cyan-50'
                                                        }`}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap items-center gap-3 pt-3">
                                            <a
                                                href={project.liveLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={(e) => e.stopPropagation()}
                                                className={`inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg font-semibold text-xs tracking-wide transition-all duration-300 backdrop-blur-md hover:scale-[1.02] active:scale-[0.98] group/btn ${isDark
                                                    ? 'bg-gradient-to-r from-[#00f2fe]/20 to-[#4facfe]/20 hover:from-[#00f2fe] hover:to-[#4facfe] border border-[#00f2fe]/50 hover:border-[#00f2fe] text-white hover:text-slate-950 shadow-[0_0_15px_rgba(0,242,254,0.2)] hover:shadow-[0_0_25px_rgba(0,242,254,0.6)]'
                                                    : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white border border-cyan-500/30 shadow-md shadow-cyan-600/25 hover:shadow-cyan-600/40'
                                                    }`}
                                            >
                                                <span>View Project</span>
                                                <ExternalLink className={`h-4 w-4 transition-all duration-300 ease-in-out group-hover/btn:rotate-45 ${isDark ? 'text-[#00f2fe] group-hover/btn:text-slate-950' : 'text-white'
                                                    }`} />
                                            </a>

                                            <a
                                                href={project.gitLink}
                                                target={project.gitLink !== "#" ? "_blank" : undefined}
                                                rel={project.gitLink !== "#" ? "noopener noreferrer" : undefined}
                                                onClick={(e) => e.stopPropagation()}
                                                className={`inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg font-medium text-xs tracking-wide transition-all duration-200 border ${isDark
                                                    ? 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-200 hover:text-white'
                                                    : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700 hover:text-slate-900'
                                                    }`}
                                            >
                                                <svg
                                                    className="h-4 w-4 fill-current"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                                </svg>
                                                <span>Source Code</span>
                                            </a>
                                        </div>

                                    </div>

                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

export default Projects;