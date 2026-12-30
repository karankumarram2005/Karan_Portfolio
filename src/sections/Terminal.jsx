import { useEffect, useRef, useState, useCallback } from "react";
import { Terminal as TerminalIcon, CornerDownLeft, ArrowUpRight, Mail, GitBranch } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS DATA
// ─────────────────────────────────────────────────────────────────────────────
const PROJECTS_DATA = [
    {
        slug: "devpulse",
        name: "DevPulse",
        tagline: "Real-time developer activity dashboard with GitHub API integration",
        stack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Tailwind CSS"],
        liveUrl: "https://devpulse-portfolio.netlify.app/",
        apiHealthUrl: "",
        repoUrl: "https://github.com/karankumarram2005/Devpulse",
        highlights: [
            "Real-time GitHub event streaming via WebSockets",
            "JWT-secured REST API backend on Express",
            "MongoDB aggregation for activity analytics",
            "Responsive dark-mode-first UI with Tailwind",
        ],
    },
    {
        slug: "expense-tracker",
        name: "Expense Tracker",
        tagline: "Smart expense management app with auto-total and category filters",
        stack: ["React", "Vite", "JavaScript", "HTML5", "CSS3"],
        liveUrl: "https://karankumarram2005.github.io/Expense-tracker/",
        apiHealthUrl: "",
        repoUrl: "https://github.com/karankumarram2005/Expense-tracker",
        highlights: [
            "Filter and sort expenses by category & date",
            "Automatic total calculation with live updates",
            "localStorage persistence across sessions",
            "Mobile-responsive layout with clean UX",
        ],
    },
    {
        slug: "country-container",
        name: "Country Container",
        tagline: "Explore country details, flags, and population data via REST Countries API",
        stack: ["React", "REST Countries API", "JavaScript", "CSS3"],
        liveUrl: "https://karankumarram2005.github.io/Country-Container/",
        apiHealthUrl: "",
        repoUrl: "https://github.com/karankumarram2005/Country-Container",
        highlights: [
            "Live data from REST Countries public API",
            "Search and filter by region and name",
            "Flag gallery with detail modal view",
            "Lightweight zero-dependency API integration",
        ],
    },
    {
        slug: "virtual-file-system",
        name: "Virtual File System",
        tagline: "In-browser CLI-based file system simulation with Unix commands",
        stack: ["JavaScript", "HTML5", "CSS3", "Node.js"],
        liveUrl: "https://github.com/karankumarram2005",
        apiHealthUrl: "",
        repoUrl: "https://github.com/karankumarram2005",
        highlights: [
            "Full CRUD operations on virtual directories & files",
            "Supports ls, cd, mkdir, rm, cat, touch, pwd",
            "Session-based state with no backend dependency",
            "Terminal-style UI mimicking a real shell",
        ],
    },
    {
        slug: "birthday-animation",
        name: "Birthday Animation",
        tagline: "Interactive multi-page animated celebration web app with Framer Motion & confetti effects",
        stack: ["React", "JavaScript", "Tailwind CSS", "Framer Motion", "React Router"],
        liveUrl: "https://karankumarram2005.github.io/Birthday-Animation/",
        apiHealthUrl: "",
        repoUrl: "https://github.com/karankumarram2005/Birthday-Animation",
        highlights: [
            "Choreographed multi-step page transitions and interactive animations using Framer Motion",
            "Dynamic celebration triggers powered by canvas-confetti and custom UI states",
            "Multi-route navigation with React Router v7 and responsive Tailwind CSS v4 styling",
        ],
    },
    {
        slug: "wedding-invitation",
        name: "Digital Wedding Invitation",
        tagline: "Interactive event invitation web app with countdown, schedule, and venue details",
        stack: ["React", "JavaScript", "Tailwind CSS", "Vite"],
        liveUrl: "https://br-marriage-invitation.netlify.app/",
        apiHealthUrl: "",
        repoUrl: "https://app.netlify.com/projects/br-marriage-invitation/overview",
        highlights: [
            "Modern component-based UI built with React 19 and Vite for fast load times",
            "Responsive, mobile-first invitation design styled with Tailwind CSS v4",
            "Interactive event schedule, countdown, and venue details optimized for mobile sharing",
        ],
    },
];

// ─────────────────────────────────────────────────────────────────────────────
// VIRTUAL FILE SYSTEM
// ─────────────────────────────────────────────────────────────────────────────
const buildVFS = () => {
    const projectFiles = {};

    PROJECTS_DATA.forEach((p) => {
        projectFiles[`${p.slug}.md`] = {
            type: "file",
            content: `# ${p.name}\n\n${p.tagline}\n\n## Stack\n${p.stack.join(" · ")}\n\n## Highlights\n${p.highlights.map((h) => `• ${h}`).join("\n")}\n\n## Links\nLive: ${p.liveUrl}\nRepo: ${p.repoUrl}`,
        };
    });

    return {
        "~": {
            type: "dir",
            children: {
                projects: {
                    type: "dir",
                    children: projectFiles,
                },
                skills: {
                    type: "dir",
                    children: {
                        "frontend.md": {
                            type: "file",
                            content: "# Frontend\nReact · JavaScript · Tailwind CSS · HTML5 · CSS3 · Bootstrap · Framer Motion · Next.js",
                        },
                        "backend.md": {
                            type: "file",
                            content: "# Backend\nNode.js · Express.js · REST APIs · JWT · MVC · WebSockets · Streams",
                        },
                        "databases.md": {
                            type: "file",
                            content: "# Databases & Cloud\nMongoDB · Mongoose · Redis · AWS S3 · Razorpay",
                        },
                        "devops.md": {
                            type: "file",
                            content: "# DevOps & Tools\nGit · Docker · Postman · Linux · Bash · CI/CD",
                        },
                    },
                },
                education: {
                    type: "dir",
                    children: {
                        "degree.md": {
                            type: "file",
                            content: "# Education\nBachelor of Computer Applications (BCA)\nCurrently pursuing — Full Stack MERN Developer track",
                        },
                    },
                },
                achievements: {
                    type: "dir",
                    children: {
                        "milestones.md": {
                            type: "file",
                            content: "# Achievements\n• Built 4+ production-ready web apps\n• Self-taught MERN stack developer\n• Open to internships & junior roles",
                        },
                    },
                },
                "about.md": {
                    type: "file",
                    content: "# About Karan\n\nFull Stack Developer  specializing in MERN stack.\nPassionate about building scalable, beautiful web apps.\n\nCurrently open to internships and junior developer roles.",
                },
                "contact.json": {
                    type: "file",
                    content: '{\n  "email": "karank41521@gmail.com",\n  "github": "https://github.com/karankumarram2005",\n  "linkedin": "https://www.linkedin.com/in/karan-kumar-ram-b6b68338b/"\n}',
                },
                "resume.pdf": {
                    type: "file",
                    content: "[Binary PDF — use 'download resume' to save]",
                },
                ".env": {
                    type: "file",
                    hidden: true,
                    content: 'SECRET_KEY="nice_try_recruiter_hire_karan_instead"',
                },
            },
        },
    };
};

const VFS = buildVFS();

// ─────────────────────────────────────────────────────────────────────────────
// HELPER UTILITIES
// ─────────────────────────────────────────────────────────────────────────────

const resolvePath = (path) => {
    const rawParts = path.replace(/^~\/?/, "").split("/").filter(Boolean);
    const resolvedParts = [];
    const nodes = [VFS["~"]];

    for (const part of rawParts) {
        if (part === ".") continue;
        if (part === "..") {
            if (resolvedParts.length > 0) {
                resolvedParts.pop();
                nodes.pop();
            }
            continue;
        }

        const current = nodes[nodes.length - 1];
        if (!current || current.type !== "dir") return null;

        const actualName = Object.keys(current.children).find(
            (name) => name.toLowerCase() === part.toLowerCase()
        );

        if (!actualName) return null;

        resolvedParts.push(actualName);
        nodes.push(current.children[actualName]);
    }

    return {
        node: nodes[nodes.length - 1],
        path: resolvedParts.length
            ? `~/${resolvedParts.join("/")}`
            : "~",
    };
};

const getNode = (path) => resolvePath(path)?.node ?? null;

const getDirectorySuggestions = (dirPath) => {
    const node = getNode(dirPath);
    const folders = Object.entries(node?.children || {})
        .filter(([, item]) => item.type === "dir" && !item.hidden)
        .map(([name]) => ({
            label: `📁 ${name}`,
            command: `cd ${name}`,
        }));

    if (dirPath !== "~") {
        folders.unshift({ label: "↩ ..", command: "cd .." });
    }

    return folders;
};

const getFileSuggestions = (dirPath) => {
    const node = getNode(dirPath);
    return Object.entries(node?.children || {})
        .filter(([, item]) => item.type === "file" && !item.hidden)
        .map(([name]) => ({
            label: name,
            command: `cat ${name}`,
        }));
};

const linkify = (text, matrixMode) => {
    const urlRegex = /(https?:\/\/[^\s]+|mailto:[^\s]+)/g;
    const parts = text.split(urlRegex);

    return parts.map((part, i) => {
        if (/^(https?:\/\/|mailto:)/.test(part)) {
            return (
                <a
                    key={i}
                    href={part}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`underline underline-offset-2 hover:opacity-80 transition-opacity ${matrixMode ? "text-[#00ff41]" : "text-[#00f2fe]"
                        }`}
                >
                    {part}
                </a>
            );
        }

        return part;
    });
};

const RESUME_DOWNLOAD_BAR = `Downloading resume.pdf...
[██████████] 100% — Done!
resume.pdf saved. Check your downloads folder.`;

// ─────────────────────────────────────────────────────────────────────────────
// TERMINAL COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
function Terminal() {
    const { isDark } = useTheme();

    const [input, setInput] = useState("");
    const [cwd, setCwd] = useState("~");
    const [matrixMode, setMatrix] = useState(false);

    const [history, setHistory] = useState([
        { type: "response", text: "Welcome to Karan's Developer Shell 🚀" },
        { type: "response", text: "Type 'help' to see all available commands." },
        { type: "command", text: "status" },
        {
            type: "response",
            text: "🟢 Available for Internship | 🟢 Open to Full Stack Opportunities",
        },
    ]);

    const [cmdHistory, setCmdHistory] = useState(["status"]);
    const [historyIndex, setHistoryIndex] = useState(-1);

    const inputRef = useRef(null);
    const bodyRef = useRef(null);

    useEffect(() => {
        if (bodyRef.current) {
            bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
        }
    }, [history]);

    const prompt = `karan@dev:${cwd} $`;

    const pushLines = useCallback((lines) => {
        setHistory((prev) => [...prev, ...lines]);
    }, []);

    // COMMAND ENGINE
    const executeCommand = useCallback(async (rawInput) => {
        const trimmed = rawInput.trim();
        if (!trimmed) return;

        const [cmd, ...args] = trimmed.split(/\s+/);
        const cmdLower = cmd.toLowerCase();

        setCmdHistory((prev) => [...prev, trimmed]);
        setHistoryIndex(-1);
        setInput("");

        const echoLine = {
            type: "command",
            text: trimmed,
            prompt,
        };

        if (cmdLower === "clear") {
            setHistory([
                {
                    type: "response",
                    text: "Terminal cleared. Type 'help' to continue.",
                },
            ]);
            return;
        }

        if (cmdLower === "help") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: `Available Commands:

  about        → Know me
  whoami       → Full profile card
  status       → Availability
  tech         → Tech stack
  projects     → Project list
  inspect <slug> → Deep-dive a project
  goals        → Career goals
  hobbies      → Personal interests
  contact      → Get in touch
  github       → Fetch my live repos
  git log      → Learning & project timeline
  ping         → Live latency check
  download resume → Save my resume
  matrix       → Toggle hacker mode
  matrix off   → Exit hacker mode
  pwd          → Current directory
  ls / ls -la  → List files
  cd <dir>     → Change directory
  cd ..        → Go up
  cat <file>   → Read a file
  clear        → Clear terminal

Easter eggs: sudo, rcb, coffee, hire`,
                },
            ]);
            return;
        }

        if (cmdLower === "about") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: `Hi, I'm Karan 👋

A passionate Full Stack Developer focused on building scalable web
applications and premium user interfaces.

Currently mastering React, Node.js, Express, and MongoDB.
Open to internships and junior developer roles.`,
                },
            ]);
            return;
        }

        if (cmdLower === "whoami") {
            pushLines([
                echoLine,
                {
                    type: "whoami-card",
                },
            ]);
            return;
        }

        if (cmdLower === "status") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: `🟢 Available for Internship
🟢 Open to Full Stack Opportunities
🟢 Available for Freelance Projects`,
                },
            ]);
            return;
        }

        if (cmdLower === "tech") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: `Frontend:
  React · JavaScript (ES6+) · Tailwind CSS · HTML5 · CSS3 · Next.js

Backend:
  Node.js · Express.js · MongoDB · REST APIs · JWT · WebSockets

DevOps & Tools:
  Git · Docker · Postman · Linux · AWS S3 · Redis`,
                },
            ]);
            return;
        }

        if (cmdLower === "projects" && args.length === 0) {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: "My Projects — select a slug to inspect:",
                },
                {
                    type: "project-list",
                    projects: PROJECTS_DATA,
                },
                {
                    type: "response",
                    text: "Click any project slug above or run: inspect <slug>",
                },
            ]);
            return;
        }

        if (cmdLower === "inspect") {
            const slug = args[0]?.toLowerCase();
            const normalizedSlug = slug?.replace(/\.md$/, "");
            const project = PROJECTS_DATA.find(
                (p) =>
                    p.slug.toLowerCase() === slug ||
                    p.slug.toLowerCase() === normalizedSlug
            );

            if (!slug || !project) {
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: `inspect: ${slug
                            ? `unknown project slug '${args[0]}'.`
                            : "missing project slug."
                            } Available projects:`,
                    },
                    {
                        type: "suggestions",
                        items: PROJECTS_DATA.map((p) => ({
                            label: p.slug,
                            command: `inspect ${p.slug}`,
                        })),
                    },
                ]);
                return;
            }

            pushLines([
                echoLine,
                {
                    type: "response",
                    text: `┌── ${project.name} ───────────────────────────
│  ${project.tagline}
│
│  Stack: ${project.stack.join(" · ")}
│
│  Highlights:
${project.highlights.map((h) => `│    • ${h}`).join("\n")}
│
│  Live  : ${project.liveUrl}
│  Repo  : ${project.repoUrl}
└──────────────────────────────────────────────`,
                },
            ]);
            return;
        }

        if (cmdLower === "goals") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: `🎯 Become a highly skilled Full Stack Developer
🎯 Build production-grade applications
🎯 Master scalable backend architecture
🎯 Contribute to open-source projects
🎯 Land a full-time dev role / strong internship`,
                },
            ]);
            return;
        }

        if (cmdLower === "hobbies") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: `🏏 Cricket Fan (RCB — Ee Sala Cup Namde!)
🎨 Premium UI Engineering
📚 Learning New Technologies
💻 Building Side Projects
☕ Coffee-powered late-night coding sessions`,
                },
            ]);
            return;
        }

        if (cmdLower === "contact") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: `📧 Email   : karank41521@gmail.com
💻 GitHub  : https://github.com/karankumarram2005
🔗 LinkedIn: https://www.linkedin.com/in/karan-kumar-ram-b6b68338b/`,
                },
            ]);
            return;
        }

        // ── git log ───────────────────────────────────────────────────────
        if (cmdLower === "git" && args[0]?.toLowerCase() === "log") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: `* 2026-11  feat: neon-portfolio v2 — glassmorphism + light/dark theme
* 2026-10  feat: virtual-file-system — in-browser CLI simulation
* 2026-09  feat: expense-tracker — React + localStorage CRUD app
* 2026-08  feat: country-container — REST Countries API integration
* 2026-07  feat: devpulse — real-time GitHub activity dashboard
* 2026-06  chore: mastered MongoDB aggregation & Mongoose schemas
* 2026-05  chore: JWT auth & Role-Based Access Control deep dive
* 2026-04  chore: completed Node.js + Express REST API bootcamp
* 2026-03  feat: first full MERN stack project deployed
* 2026-01  init: started React & JavaScript ES6+ journey`,
                },
            ]);
            return;
        }

        // ── github ───────────────────────────────────────────────────────
        if (cmdLower === "github") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: "⏳ Fetching repos from GitHub...",
                },
            ]);

            try {
                const response = await fetch(
                    "https://api.github.com/users/karankumarram2005/repos?sort=updated&per_page=6"
                );

                const repos = await response.json();

                if (!Array.isArray(repos)) {
                    throw new Error("API limit hit or no repos returned.");
                }

                const lines = repos
                    .map(
                        (repo) =>
                            `  ★ ${repo.stargazers_count}  ${repo.name}${repo.description
                                ? ` — ${repo.description}`
                                : ""
                            }\n     Lang: ${repo.language || "N/A"}  |  ${repo.html_url}`
                    )
                    .join("\n\n");

                pushLines([
                    {
                        type: "response",
                        text: `Latest Repositories:\n\n${lines}`,
                    },
                ]);
            } catch {
                pushLines([
                    {
                        type: "response",
                        text: "github: could not reach GitHub API. Check your connection.",
                    },
                ]);
            }

            return;
        }

        // ── ping ──────────────────────────────────────────────────────────
        if (cmdLower === "ping") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: "⏳ Running latency checks...",
                },
            ]);

            const targets = [
                {
                    name: "GitHub API",
                    url: "https://api.github.com",
                },
                ...PROJECTS_DATA.filter(
                    (project) =>
                        project.apiHealthUrl &&
                        project.apiHealthUrl.trim() !== ""
                ).map((project) => ({
                    name: project.name,
                    url: project.apiHealthUrl,
                })),
            ];

            const results = await Promise.all(
                targets.map(async ({ name, url }) => {
                    const startTime = performance.now();

                    try {
                        const response = await fetch(url, {
                            mode: "no-cors",
                        });

                        const elapsed = Math.round(
                            performance.now() - startTime
                        );

                        return `  ${name.padEnd(20)} ${response.status || 200
                            } OK    ${elapsed}ms`;
                    } catch {
                        const elapsed = Math.round(
                            performance.now() - startTime
                        );

                        return `  ${name.padEnd(20)} reachable  ~${elapsed}ms`;
                    }
                })
            );

            pushLines([
                {
                    type: "response",
                    text: `PING results:\n\n${results.join("\n")}`,
                },
            ]);
            return;
        }

        // ── download resume ───────────────────────────────────────────────
        if (
            cmdLower === "download" &&
            args[0]?.toLowerCase() === "resume"
        ) {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: RESUME_DOWNLOAD_BAR,
                },
            ]);

            const link = document.createElement("a");
            link.href = "/resume.pdf";
            link.download = "Karan_Kumar_Ram_Resume.pdf";
            link.click();

            return;
        }

        // ── matrix toggle ─────────────────────────────────────────────────
        if (cmdLower === "matrix") {
            const off = args[0]?.toLowerCase() === "off";

            if (off && matrixMode) {
                setMatrix(false);
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: "[ Theme restored to default cyan mode ]",
                    },
                ]);
            } else if (!matrixMode) {
                setMatrix(true);
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: `01001011 01000001 01010010 01000001 01001110
10101010 11001100 00110011 11100011 00001111
00110011 11100110 10101010 01010101 11110000

██╗  ██╗ █████╗  ██████╗  █████╗ ███╗  ██╗
██║ ██╔╝██╔══██╗██╔══██╗██╔══██╗████╗ ██║
█████╔╝ ███████║██████╔╝███████║██╔██╗██║
██╔═██╗ ██╔══██║██╔══██╗██╔══██║██║╚████║
██║  ██╗██║  ██║██║  ██║██║  ██║██║  ███║
╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚══╝

Wake up, Neo... You're in Karan's dev environment. 🟢
Run 'matrix off' to return to normal mode.`,
                    },
                ]);
            } else {
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: "Matrix mode is already active. Run 'matrix off' to exit.",
                    },
                ]);
            }

            return;
        }

        // ── theme default ─────────────────────────────────────────────────
        if (
            cmdLower === "theme" &&
            args[0]?.toLowerCase() === "default"
        ) {
            setMatrix(false);
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: "[ Theme restored to default cyan mode ]",
                },
            ]);
            return;
        }

        // ── pwd ───────────────────────────────────────────────────────────
        if (cmdLower === "pwd") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: cwd,
                },
            ]);
            return;
        }

        // ── ls ────────────────────────────────────────────────────────────
        if (cmdLower === "ls") {
            const node = getNode(cwd);

            if (!node || node.type !== "dir") {
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: `ls: ${cwd}: not a directory`,
                    },
                ]);
                return;
            }

            const showHidden =
                args.includes("-la") ||
                args.includes("-a") ||
                args.includes("-al");

            const entries = Object.entries(node.children)
                .filter(([, item]) => showHidden || !item.hidden)
                .map(([name, item]) => ({
                    name,
                    type: item.type,
                }));

            pushLines([
                echoLine,
                {
                    type: "directory-list",
                    entries,
                    showDetails: showHidden,
                    showParent: cwd !== "~",
                },
            ]);
            return;
        }

        // ── cd (case-insensitive) ─────────────────────────────────────────
        if (cmdLower === "cd") {
            const target = args[0];

            if (!target || target === "~" || target === "/") {
                setCwd("~");
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: "~ (home)",
                    },
                ]);
                return;
            }

            const requestedPath = target.startsWith("~/")
                ? target
                : cwd === "~"
                    ? `~/${target}`
                    : `${cwd}/${target}`;

            const resolved = resolvePath(requestedPath);

            if (!resolved) {
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: `cd: ${target}: No such directory. Available folders in ${cwd}:`,
                    },
                    {
                        type: "suggestions",
                        items: getDirectorySuggestions(cwd),
                    },
                ]);
            } else if (resolved.node.type !== "dir") {
                const fileName = resolved.path.split("/").pop();
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: `cd: ${target}: Not a directory. Open file or choose a folder:`,
                    },
                    {
                        type: "suggestions",
                        items: [
                            { label: `📄 cat ${fileName}`, command: `cat ${target}` },
                            ...getDirectorySuggestions(cwd),
                        ],
                    },
                ]);
            } else {
                setCwd(resolved.path);

                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: resolved.path,
                    },
                ]);
            }

            return;
        }

        // ── cat (case-insensitive) ────────────────────────────────────────
        if (cmdLower === "cat") {
            const filename = args[0];
            const fileSuggestions = getFileSuggestions(cwd);

            if (!filename) {
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: `cat: missing filename. Available files in ${cwd}:`,
                    },
                    {
                        type: "suggestions",
                        items: fileSuggestions,
                    },
                ]);
                return;
            }

            const requestedPath = filename.startsWith("~/")
                ? filename
                : cwd === "~"
                    ? `~/${filename}`
                    : `${cwd}/${filename}`;

            const resolved = resolvePath(requestedPath);

            if (!resolved) {
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: `cat: ${filename}: No such file. Available files in ${cwd}:`,
                    },
                    {
                        type: "suggestions",
                        items: fileSuggestions,
                    },
                ]);
            } else if (resolved.node.type === "dir") {
                const dirName = resolved.path.split("/").pop();
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: `cat: ${filename}: Is a directory. Open folder or read a file:`,
                    },
                    {
                        type: "suggestions",
                        items: [
                            { label: `📁 cd ${dirName}`, command: `cd ${filename}` },
                            ...fileSuggestions,
                        ],
                    },
                ]);
            } else {
                pushLines([
                    echoLine,
                    {
                        type: "response",
                        text: resolved.node.content,
                    },
                ]);
            }

            return;
        }

        // ── Easter eggs ───────────────────────────────────────────────────
        if (cmdLower === "sudo") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: "Permission denied: User 'visitor' is not in the sudoers file.\nThis incident will be reported to Karan! 🚨",
                },
            ]);
            return;
        }

        if (cmdLower === "rcb") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: "❤️‍🔥 Ee Sala Cup Namde! 🏏\nHuge Royal Challengers Bangalore fan right here!",
                },
            ]);
            return;
        }

        if (cmdLower === "coffee") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: `  ( (
   ) )
 ........
 |      |]
 \\      /
  '____'

☕ Developer fuel loaded. Ready to ship features!`,
                },
            ]);
            return;
        }

        if (cmdLower === "hire") {
            pushLines([
                echoLine,
                {
                    type: "response",
                    text: `🚀 Fast-tracking your application...

Status: Ready to build incredible full-stack experiences for your team!
Contact: karank41521@gmail.com
GitHub : https://github.com/karankumarram2005

Looking forward to contributing! 💪`,
                },
            ]);
            return;
        }

        // ── Unknown command ───────────────────────────────────────────────
        pushLines([
            echoLine,
            {
                type: "response",
                text: `bash: ${cmd}: command not found\nRun 'help' to see all available commands.`,
            },
        ]);
    },
        [cwd, matrixMode, prompt, pushLines]
    );

    // ─────────────────────────────────────────────────────────────────────────
    // INTERACTIVE DIRECTORY CLICK
    // Executes cd <folder> followed by ls
    // ─────────────────────────────────────────────────────────────────────────
    const handleDirectoryClick = (folderName) => {
        const requestedPath =
            cwd === "~"
                ? `~/${folderName}`
                : `${cwd}/${folderName}`;

        const resolved = resolvePath(requestedPath);

        if (!resolved || resolved.node.type !== "dir") return;

        const nextPrompt = `karan@dev:${resolved.path} $`;

        const entries = Object.entries(resolved.node.children)
            .filter(([, item]) => !item.hidden)
            .map(([name, item]) => ({
                name,
                type: item.type,
            }));

        setCmdHistory((previous) => [
            ...previous,
            `cd ${folderName}`,
            "ls",
        ]);

        setHistoryIndex(-1);
        setCwd(resolved.path);

        pushLines([
            {
                type: "command",
                text: `cd ${folderName}`,
                prompt,
            },
            {
                type: "response",
                text: resolved.path,
            },
            {
                type: "command",
                text: "ls",
                prompt: nextPrompt,
            },
            {
                type: "directory-list",
                entries,
                showDetails: false,
                showParent: resolved.path !== "~",
            },
        ]);
    };

    // ─────────────────────────────────────────────────────────────────────────
    // KEYBOARD: ARROW HISTORY + TAB AUTOCOMPLETE
    // ─────────────────────────────────────────────────────────────────────────
    const handleKeyDown = (event) => {
        if (event.key === "ArrowUp") {
            event.preventDefault();

            if (!cmdHistory.length) return;

            const nextIndex = Math.min(
                historyIndex + 1,
                cmdHistory.length - 1
            );

            setHistoryIndex(nextIndex);
            setInput(
                cmdHistory[cmdHistory.length - 1 - nextIndex]
            );
        } else if (event.key === "ArrowDown") {
            event.preventDefault();

            if (historyIndex > 0) {
                const nextIndex = historyIndex - 1;

                setHistoryIndex(nextIndex);
                setInput(
                    cmdHistory[cmdHistory.length - 1 - nextIndex]
                );
            } else {
                setHistoryIndex(-1);
                setInput("");
            }
        } else if (event.key === "Tab") {
            event.preventDefault();

            if (!input.trim()) return;

            const parts = input.trim().split(/\s+/);

            // Command autocomplete
            if (parts.length === 1) {
                const allCommands = [
                    "help",
                    "about",
                    "whoami",
                    "status",
                    "tech",
                    "projects",
                    "inspect",
                    "goals",
                    "hobbies",
                    "contact",
                    "github",
                    "ping",
                    "download",
                    "matrix",
                    "theme",
                    "git",
                    "pwd",
                    "ls",
                    "cd",
                    "cat",
                    "sudo",
                    "rcb",
                    "coffee",
                    "hire",
                    "clear",
                ];

                const matches = allCommands.filter((command) =>
                    command.startsWith(parts[0].toLowerCase())
                );

                if (matches.length === 1) {
                    setInput(matches[0]);
                }
            } else {
                const subCmd = parts[0].toLowerCase();
                const prefix = parts[parts.length - 1].toLowerCase();

                if (subCmd === "inspect") {
                    const slugs = PROJECTS_DATA.map((p) => p.slug);
                    const matches = slugs.filter((slug) =>
                        slug.toLowerCase().startsWith(prefix)
                    );
                    if (matches.length === 1) {
                        parts[parts.length - 1] = matches[0];
                        setInput(parts.join(" "));
                    }
                } else {
                    const node = getNode(cwd);

                    if (node?.children) {
                        const names = Object.entries(node.children)
                            .filter(([, item]) => {
                                if (item.hidden) return false;
                                if (subCmd === "cd") return item.type === "dir";
                                if (subCmd === "cat") return item.type === "file";
                                return true;
                            })
                            .map(([name]) => name);

                        const matches = names.filter((name) =>
                            name.toLowerCase().startsWith(prefix)
                        );

                        if (matches.length === 1) {
                            parts[parts.length - 1] = matches[0];
                            setInput(parts.join(" "));
                        }
                    }
                }
            }
        }
    };

    const handleFormSubmit = (event) => {
        event.preventDefault();
        executeCommand(input);
    };

    // ─────────────────────────────────────────────────────────────────────────
    // QUICK RUN CHIPS
    // ─────────────────────────────────────────────────────────────────────────
    const QUICK_CHIPS = [
        "help",
        "ls",
        "projects",
        "whoami",
        "github",
        "ping",
        "git log",
        "matrix",
        "clear",
    ];

    const accent = matrixMode ? "#00ff41" : "#00f2fe";
    const currentDirNode = getNode(cwd);
    const explorerEntries = Object.entries(currentDirNode?.children || {})
        .filter(([, item]) => !item.hidden)
        .map(([name, item]) => ({ name, type: item.type }));

    return (
        <section
            id="terminal"
            className={`w-full py-10 sm:py-12 transition-colors duration-300 ${isDark ? "text-slate-100" : "text-slate-800"
                }`}
        >
            <div className="w-full max-w-4xl mx-auto px-3 sm:px-6">

                {/* Section Header */}
                <div className="mb-4 sm:mb-8">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-cyan-400 border border-cyan-500/20 mb-3">
                        <TerminalIcon
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                        />
                        <span>Interactive Shell</span>
                    </div>

                    <h2
                        className={`text-xl sm:text-3xl font-extrabold tracking-tight transition-colors duration-300 ${isDark ? "text-white" : "text-slate-900"
                            }`}
                    >
                        Developer Environment
                    </h2>

                    <p
                        className={`mt-2 max-w-2xl text-xs sm:text-sm leading-relaxed transition-colors duration-300 ${isDark ? "text-slate-400" : "text-slate-600"
                            }`}
                    >
                        A fully interactive Linux-style developer shell.
                        Explore projects, run live checks, and discover my stack.
                    </p>
                </div>

                {/* Quick Run Chips */}
                <div
                    className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-2"
                    style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                    }}
                >
                    <span className="text-[10px] font-mono text-slate-500 uppercase shrink-0 mr-1">
                        QUICK RUN:
                    </span>

                    {QUICK_CHIPS.map((chip) => (
                        <button
                            key={chip}
                            type="button"
                            onClick={() => executeCommand(chip)}
                            className={`px-2.5 py-1 rounded-md font-mono text-[10px] sm:text-xs transition-all shrink-0 cursor-pointer active:scale-95 ${isDark
                                ? "bg-white/[0.03] hover:bg-[#00f2fe]/10 border border-white/10 hover:border-[#00f2fe]/40 text-slate-300 hover:text-[#00f2fe]"
                                : "bg-white hover:bg-cyan-50 border border-slate-300 hover:border-cyan-500 text-slate-700 hover:text-cyan-700 shadow-sm"
                                }`}
                        >
                            ${chip}
                        </button>
                    ))}
                </div>

                {/* Terminal Window with Ambient Glow Wrapper */}
                <div className="relative group/term">
                    {/* Ambient Glow Behind Terminal */}
                    <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute -inset-1 rounded-2xl blur-xl transition-opacity duration-500 ${matrixMode
                            ? "bg-gradient-to-r from-[#00ff41]/25 via-emerald-500/10 to-[#00ff41]/25 opacity-75 group-hover/term:opacity-100"
                            : isDark
                                ? "bg-gradient-to-r from-[#00f2fe]/20 via-cyan-500/10 to-[#4facfe]/20 opacity-60 group-hover/term:opacity-90"
                                : "bg-gradient-to-r from-cyan-400/25 via-sky-300/15 to-blue-400/25 opacity-55 group-hover/term:opacity-85"
                            }`}
                    />

                    <div
                        onClick={() => inputRef.current?.focus()}
                        className={`relative w-full rounded-xl sm:rounded-2xl border backdrop-blur-xl overflow-hidden cursor-text transition-all duration-300 ${matrixMode
                            ? "border-[#00ff41]/45 ring-1 ring-[#00ff41]/15 shadow-[0_0_36px_rgba(0,255,65,0.2)] bg-[#020d02]/97"
                            : isDark
                                ? "border-[#00f2fe]/25 ring-1 ring-white/5 shadow-[0_0_40px_rgba(0,242,254,0.12),0_24px_60px_rgba(0,0,0,0.75)] bg-[#070b12]/95"
                                : "border-cyan-500/35 ring-1 ring-cyan-500/10 shadow-[0_14px_40px_rgba(6,182,212,0.18),0_20px_50px_rgba(0,0,0,0.12)] bg-[#070b12]/95"
                            }`}
                    >
                        {/* Window Header */}
                        <div
                            className={`px-3 sm:px-4 py-2.5 sm:py-3 border-b flex items-center justify-between gap-2 select-none transition-colors duration-300 ${matrixMode
                                ? "bg-[#010a01]/90 border-[#00ff41]/20"
                                : "bg-slate-900/90 border-[#00f2fe]/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                                }`}
                        >
                            <div className="flex space-x-1.5 sm:space-x-2 shrink-0">
                                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-rose-500/80" />
                                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-500/80" />
                                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500/80" />
                            </div>

                            <span
                                className="min-w-0 flex-1 text-center text-[10px] sm:text-xs font-mono tracking-wide truncate"
                                style={{
                                    color: matrixMode ? "#00ff41" : "#94a3b8",
                                }}
                            >
                                karan@developer-terminal:{cwd}
                            </span>

                            <div
                                className="shrink-0 text-[9px] sm:text-[10px] font-mono"
                                style={{
                                    color: matrixMode
                                        ? "#00ff4199"
                                        : "#64748b",
                                }}
                            >
                                {matrixMode ? "matrix-mode" : "zsh 5.9"}
                            </div>
                        </div>

                        {/* Split Content: Main Terminal + Desktop Side Directory Panel */}
                        <div className="flex flex-col lg:flex-row">
                            {/* Terminal Body */}
                            <div
                                ref={bodyRef}
                                className="flex-1 min-w-0 p-3 sm:p-6 font-mono text-[11px] sm:text-sm space-y-2.5 sm:space-y-3 min-h-[260px] sm:min-h-[320px] max-h-[380px] sm:max-h-[440px] overflow-y-auto scroll-smooth"
                                style={{
                                    color: matrixMode ? "#00ff41" : "#cbd5e1",
                                }}
                            >
                        {history.map((line, index) => (
                            <div key={index}>
                                {/* Command Output */}
                                {line.type === "command" ? (
                                    <p
                                        className="flex items-start gap-1.5 flex-wrap"
                                        style={{ color: accent }}
                                    >
                                        <span
                                            style={{
                                                color: matrixMode
                                                    ? "#00ff4166"
                                                    : "#64748b",
                                            }}
                                        >
                                            {line.prompt || "$"}
                                        </span>

                                        <span className="font-semibold">
                                            {line.text}
                                        </span>
                                    </p>
                                ) : line.type === "whoami-card" ? (

                                    /* Interactive Developer Profile Card */
                                    <div
                                        onClick={(event) => event.stopPropagation()}
                                        className={`ml-2 sm:ml-4 my-1 max-w-xl rounded-xl border p-3.5 sm:p-4 transition-all ${matrixMode
                                            ? "border-[#00ff41]/30 bg-[#00ff41]/[0.04] shadow-[0_0_24px_rgba(0,255,65,0.1)]"
                                            : "border-cyan-500/25 bg-gradient-to-br from-cyan-500/[0.07] via-slate-900/70 to-blue-500/[0.05] shadow-[0_0_24px_rgba(0,242,254,0.08)]"
                                            }`}
                                    >
                                        {/* Top Row: Identity + Availability */}
                                        <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-white/10">
                                            <div className="flex items-center gap-2.5">
                                                <div
                                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${matrixMode
                                                        ? "border-[#00ff41]/40 bg-[#00ff41]/10 text-[#00ff41]"
                                                        : "border-cyan-400/40 bg-cyan-500/15 text-[#00f2fe]"
                                                        }`}
                                                >
                                                    KR
                                                </div>
                                                <div>
                                                    <h3 className={`text-xs sm:text-sm font-bold leading-tight ${matrixMode ? "text-[#00ff41]" : "text-white"}`}>
                                                        Karan Kumar Ram
                                                    </h3>
                                                    <p className="text-[10px] sm:text-xs text-slate-400">
                                                        Full-Stack Developer Student
                                                    </p>
                                                </div>
                                            </div>

                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${matrixMode
                                                    ? "border-[#00ff41]/35 bg-[#00ff41]/10 text-[#00ff41]"
                                                    : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                                                    }`}
                                            >
                                                <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${matrixMode ? "bg-[#00ff41]" : "bg-emerald-400"}`} />
                                                Open to Internships & Jobs
                                            </span>
                                        </div>

                                        {/* Middle Row: Stack & Focus */}
                                        <div className="py-3 space-y-2 text-[11px] sm:text-xs">
                                            <div className="flex flex-col sm:flex-row sm:gap-2">
                                                <span className="text-slate-500 shrink-0 w-16">STACK:</span>
                                                <span className={matrixMode ? "text-[#00ff41]/90" : "text-slate-200"}>
                                                    MERN (MongoDB, Express, React, Node.js) · Tailwind · JWT
                                                </span>
                                            </div>
                                            <div className="flex flex-col sm:flex-row sm:gap-2">
                                                <span className="text-slate-500 shrink-0 w-16">FOCUS:</span>
                                                <span className={matrixMode ? "text-[#00ff41]/90" : "text-slate-300"}>
                                                    Scalable Backend APIs &amp; Interactive User Interfaces
                                                </span>
                                            </div>
                                        </div>

                                        {/* Bottom Row: Clickable Links & Quick Commands */}
                                        <div className="pt-2.5 border-t border-white/10 flex flex-wrap items-center gap-2">
                                            <a
                                                href="https://github.com/karankumarram2005"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[10px] sm:text-xs transition-all hover:-translate-y-0.5 ${matrixMode
                                                    ? "border-[#00ff41]/30 bg-[#00ff41]/5 text-[#00ff41] hover:bg-[#00ff41]/15"
                                                    : "border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/20"
                                                    }`}
                                            >
                                                <span>GitHub</span>
                                                <ArrowUpRight className="h-3 w-3" />
                                            </a>

                                            <a
                                                href="mailto:karank41521@gmail.com"
                                                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] sm:text-xs transition-all hover:-translate-y-0.5 ${matrixMode
                                                    ? "border-[#00ff41]/30 bg-[#00ff41]/5 text-[#00ff41] hover:bg-[#00ff41]/15"
                                                    : "border-slate-700 bg-white/[0.04] text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
                                                    }`}
                                            >
                                                <Mail className="h-3 w-3" />
                                                <span>karank41521@gmail.com</span>
                                            </a>

                                            <button
                                                type="button"
                                                onClick={() => executeCommand("projects")}
                                                className={`cursor-pointer inline-flex items-center rounded-md border px-2.5 py-1 text-[10px] sm:text-xs transition-all hover:-translate-y-0.5 ${matrixMode
                                                    ? "border-[#00ff41]/30 bg-[#00ff41]/5 text-[#00ff41] hover:bg-[#00ff41]/15"
                                                    : "border-slate-700 bg-white/[0.04] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300"
                                                    }`}
                                            >
                                                $ projects
                                            </button>
                                        </div>
                                    </div>
                                ) : line.type === "directory-list" ? (

                                    /* Interactive ls Output */
                                    <div
                                        className={`pl-2 sm:pl-4 ${line.showDetails
                                            ? "flex flex-col items-start gap-1.5"
                                            : "flex flex-wrap items-center gap-2"
                                            }`}
                                    >
                                        {line.showParent && (
                                            <button
                                                type="button"
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    handleDirectoryClick("..");
                                                }}
                                                className={`cursor-pointer inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] sm:text-xs transition-all hover:-translate-y-0.5 ${matrixMode
                                                    ? "border-[#00ff41]/25 bg-[#00ff41]/5 text-[#00ff41] hover:bg-[#00ff41]/10"
                                                    : "border-slate-700 bg-slate-800/50 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300"
                                                    }`}
                                                title="Go up one directory (cd ..)"
                                            >
                                                <span>↩</span>
                                                <span>..</span>
                                            </button>
                                        )}

                                        {line.entries.length ? (
                                            line.entries.map((entry) => (
                                                <div
                                                    key={entry.name}
                                                    className={
                                                        line.showDetails
                                                            ? "flex items-center gap-3"
                                                            : ""
                                                    }
                                                >
                                                    {line.showDetails && (
                                                        <span className="text-[10px] sm:text-xs text-slate-500 select-none">
                                                            {entry.type === "dir"
                                                                ? "drwxr-xr-x"
                                                                : "-rw-r--r--"}
                                                        </span>
                                                    )}

                                                    <button
                                                        type="button"
                                                        onClick={(event) => {
                                                            event.stopPropagation();

                                                            if (entry.type === "dir") {
                                                                handleDirectoryClick(entry.name);
                                                            } else {
                                                                executeCommand(
                                                                    `cat ${entry.name}`
                                                                );
                                                            }
                                                        }}
                                                        className={`cursor-pointer inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] sm:text-xs transition-all hover:-translate-y-0.5 ${matrixMode
                                                            ? "border-[#00ff41]/25 bg-[#00ff41]/5 text-[#00ff41] hover:bg-[#00ff41]/10"
                                                            : entry.type === "dir"
                                                                ? "border-cyan-500/30 bg-cyan-500/[0.07] text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/15"
                                                                : "border-slate-700/80 bg-white/[0.03] text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 hover:bg-cyan-500/[0.06]"
                                                            }`}
                                                        title={
                                                            entry.type === "dir"
                                                                ? `cd ${entry.name} && ls`
                                                                : `cat ${entry.name}`
                                                        }
                                                    >
                                                        <span>
                                                            {entry.type === "dir"
                                                                ? "📁"
                                                                : "📄"}
                                                        </span>

                                                        {entry.name}
                                                    </button>
                                                </div>
                                            ))
                                        ) : (
                                            <span className="text-slate-500">
                                                (empty directory)
                                            </span>
                                        )}
                                    </div>
                                ) : line.type === "project-list" ? (

                                    /* Interactive Projects Output */
                                    <div className="pl-2 sm:pl-4 space-y-3">
                                        {line.projects.map((project, projectIndex) => (
                                            <div
                                                key={project.slug}
                                                className="flex flex-col items-start gap-1"
                                            >
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="text-slate-500">
                                                        {projectIndex + 1}.
                                                    </span>

                                                    <span className="font-semibold text-slate-200">
                                                        {project.name}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={(event) => {
                                                            event.stopPropagation();

                                                            executeCommand(
                                                                `inspect ${project.slug}`
                                                            );
                                                        }}
                                                        className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[10px] sm:text-xs transition-all hover:-translate-y-0.5 ${matrixMode
                                                            ? "border-[#00ff41]/30 bg-[#00ff41]/5 text-[#00ff41] hover:bg-[#00ff41]/10"
                                                            : "border-cyan-500/30 bg-cyan-500/[0.08] text-cyan-300 hover:border-cyan-400/70 hover:bg-cyan-500/15"
                                                            }`}
                                                        title={`Run: inspect ${project.slug}`}
                                                    >
                                                        {project.slug}
                                                    </button>
                                                </div>

                                                <span className="pl-5 text-[10px] leading-relaxed text-slate-400 sm:text-xs">
                                                    {project.tagline}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                ) : line.type === "suggestions" ? (

                                    /* Clickable Error Suggestions */
                                    <div className="pl-2 sm:pl-4 flex flex-wrap gap-2">
                                        {line.items.length ? (
                                            line.items.map((item) => (
                                                <button
                                                    key={`${item.command}-${item.label}`}
                                                    type="button"
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        executeCommand(item.command);
                                                    }}
                                                    className={`cursor-pointer rounded-full border px-2.5 py-1 text-[10px] sm:text-xs transition-all hover:-translate-y-0.5 ${matrixMode
                                                        ? "border-[#00ff41]/30 bg-[#00ff41]/5 text-[#00ff41] hover:bg-[#00ff41]/10"
                                                        : "border-cyan-500/25 bg-cyan-500/[0.06] text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/10"
                                                        }`}
                                                    title={`Run ${item.command}`}
                                                >
                                                    {item.label}
                                                </button>
                                            ))
                                        ) : (
                                            <span className="text-slate-500">
                                                No matching items available here.
                                            </span>
                                        )}
                                    </div>
                                ) : (

                                    /* Normal Response */
                                    <p className="pl-2 sm:pl-4 whitespace-pre-wrap leading-relaxed break-words">
                                        {linkify(line.text, matrixMode)}
                                    </p>
                                )}
                            </div>
                        ))}

                        {/* Input Row */}
                        <form
                            onSubmit={handleFormSubmit}
                            className="flex items-center pt-1.5 sm:pt-2 gap-1.5 flex-wrap"
                            style={{ color: accent }}
                        >
                            <span
                                className="text-[10px] sm:text-xs font-mono shrink-0"
                                style={{
                                    color: matrixMode
                                        ? "#00ff4199"
                                        : "#64748b",
                                }}
                            >
                                {prompt}
                            </span>

                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(event) =>
                                    setInput(event.target.value)
                                }
                                onKeyDown={handleKeyDown}
                                className="bg-transparent border-none outline-none flex-1 min-w-0 font-mono text-[11px] sm:text-sm p-0 focus:ring-0"
                                style={{
                                    color: accent,
                                    caretColor: accent,
                                }}
                                placeholder="type a command..."
                                autoComplete="off"
                                autoCapitalize="none"
                                autoCorrect="off"
                                enterKeyHint="send"
                                spellCheck={false}
                            />

                            <CornerDownLeft
                                className="h-3 w-3 sm:h-3.5 sm:w-3.5 ml-1 opacity-40 hidden sm:block shrink-0"
                                style={{
                                    color: matrixMode
                                        ? "#00ff41"
                                        : "#64748b",
                                }}
                            />
                        </form>
                            </div>
                        </div>

                        {/* Thin Bottom Status Bar */}
                        <div
                            onClick={(event) => event.stopPropagation()}
                            className={`px-3 sm:px-4 py-1.5 border-t flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono select-none transition-colors duration-300 ${matrixMode
                                ? "bg-[#010a01]/95 border-[#00ff41]/20 text-[#00ff41]/80"
                                : "bg-slate-900/90 border-white/[0.06] text-slate-400"
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => executeCommand("git log")}
                                    className={`cursor-pointer inline-flex items-center gap-1 transition-colors ${matrixMode
                                        ? "text-[#00ff41] hover:opacity-80"
                                        : "text-cyan-400 hover:text-cyan-300"
                                        }`}
                                    title="Run: git log"
                                >
                                    <GitBranch className="h-3 w-3" />
                                    <span>git:(main)</span>
                                </button>
                                <span className="hidden sm:inline text-slate-600">|</span>
                                <span className="hidden sm:inline text-slate-400 truncate max-w-[180px]">
                                    cwd: {cwd}
                                </span>
                            </div>

                            <div className="flex items-center gap-2.5">
                                <span>MERN Stack</span>
                                <span className="text-slate-600">•••</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Terminal;