export type Project = {
  title: string;
  description: string;
  tags: string[];
  metric: string;
  size: "lg" | "md" | "sm";
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  architectureKey?: "subseaops" | "rca";
};

export const personalInfo = {
  name: "Arshpreet Singh",
  title: "Software Engineer · Full-Stack & Platform",
  company: "Airtel Business",
  location: "Gurugram, India",
  email: "arshpreet1322@outlook.com",
  phone: "+91 896 853 8051",
  linkedin: "https://linkedin.com/in/arshpreet8051",
  github: "https://github.com/arshpreet1322",
  resumeUrl: "https://drive.google.com/file/d/1C9r8Imsa0LH4aJuXpUaHoT8AFFm1ZySs/view?usp=sharing",
  status: "Software Engineer · Full-Stack & Platform @ Airtel Business",
  heroSubtitle:
    "Software Engineer (Full-Stack & Platform) at Airtel Business with 2.5+ years of experience — building full-stack B2B platforms, Python automation engines, and real-time data pipelines. BTech IT Gold Medalist (9.6 GPA) with an SCI-indexed publication in Computer Vision and 500+ DSA problems solved. Experienced in architecting 0-to-1 products end-to-end, optimizing database performance, and integrating Gemini LLM via Airtel's AIBridge into production workflows.",
  avatar: {
    standing: "/avatar/standing_.png",
    swagger: "/avatar/swagger.png",
    jump: "/avatar/jump_pose.png",
    sitting: "/avatar/sitting_pose.png",
    hero: "/avatar/swagger.png"
  }
};

export const projects: Project[] = [
  {
    title: "Airtel SubseaOPS",
    description:
      "Real-time full-stack dashboard tracking global subsea cable outages using React, Node.js, and SQL. Designed backend REST APIs to handle live fault detection, reducing international circuit SR resolution time by 10 minutes.",
    tags: ["React", "Node.js", "SQL", "WebSockets", "Leaflet", "REST APIs"],
    metric: "−10 min / SR",
    size: "lg",
    architectureKey: "subseaops",
    image: "/projects/subseaops.png"
  },
  {
    title: "Python RCA Validation Engine",
    description:
      "High-throughput Python data processing engine that ingests massive telecom logs. Optimized algorithmic complexity using hash maps and batch processing, reducing a 3-day manual workflow to 3 seconds with 92% precision.",
    tags: ["Python", "Algorithms", "Hash Maps", "Batch Processing", "FastAPI"],
    metric: "3 days → 3 sec (92% precision)",
    size: "md",
    architectureKey: "rca",
    image: "/projects/RCA_engine.png"
  },
  {
    title: "Quality360 — SR Governance Portal",
    description:
      "Architected an SR audit and governance portal. Designed relational database schema and implemented Role-Based Access Control (RBAC) with automated SLA compliance tracking, improving audit efficiency by 20%.",
    tags: ["React", "Node.js", "SQL", "RBAC", "SLA Governance", "Tailwind CSS"],
    metric: "+20% efficiency",
    size: "md",
    image: "/projects/quality360.png"
  },
  {
    title: "Daksh — Airtel LMS with Gemini AIBridge",
    description:
      "Centralized Learning Management System using React, Node.js, and MongoDB. Integrated Gemini LLM via Airtel's AIBridge for automated question bank generation and training visibility (0% to 100%), reducing manual effort by 56%.",
    tags: ["React", "Node.js", "MongoDB", "Gemini LLM", "Airtel AIBridge", "Express"],
    metric: "−56% manual effort",
    size: "md",
    image: "/projects/daksh_lms.png"
  },
  {
    title: "Full-Stack Twitter Clone",
    description:
      "Scalable microservices backend using Node.js, GraphQL, and Prisma ORM. Implemented cloud-hosted PostgreSQL with Redis caching to reduce API response latency, and secure user authentication via Google OAuth and JWT.",
    tags: ["Next.js", "Node.js", "GraphQL", "Prisma ORM", "PostgreSQL", "Redis", "Google OAuth", "JWT"],
    metric: "Microservices & GraphQL",
    size: "lg",
    image: "/projects/twitter_clone.png",
    githubUrl: "https://github.com/arshpreet1322"
  },
  {
    title: "Advanced Face Recognition & Detection",
    description:
      "Implemented 68 facial landmark detection using Python, OpenCV, and Dlib, achieving 95% accuracy. Recognized with the Best Research Paper Award.",
    tags: ["Python", "OpenCV", "Dlib", "NumPy", "Computer Vision"],
    metric: "95% Accuracy · Best Paper 🏆",
    size: "sm",
    image: "/projects/face_reco.png",
    githubUrl: "https://github.com/arshpreet1322"
  }
];

export const experience = [
  {
    role: "Software Engineer (Full-Stack & Platform)",
    org: "Airtel Business, Gurugram",
    time: "July 2024 — Present",
    bullets: [
      "Engineered SubseaOPS, a real-time full-stack dashboard tracking global subsea cable outages using React, Node.js, and SQL. Designed backend REST APIs to handle live fault detection, reducing international circuit SR resolution time by 10 minutes.",
      "Architected Quality360, an SR audit and governance portal. Designed the relational database schema and implemented Role-Based Access Control (RBAC) with automated SLA compliance tracking, improving audit efficiency by 20%.",
      "Built a high-throughput Python data processing engine (RCA validator) that ingests massive telecom logs. Optimized algorithmic complexity using hash maps and batch processing, reducing a 3-day manual workflow to 3 seconds with 92% precision.",
      "Developed Daksh, a centralized Learning Management System using React, Node.js, and MongoDB. Integrated Gemini LLM via Airtel's AIBridge for automated question bank generation and training visibility (0% to 100%), reducing manual effort by 56%."
    ]
  },
  {
    role: "GET Intern — Software & Automation",
    org: "Airtel Business, Gurugram",
    time: "Jan 2024 — June 2024",
    bullets: [
      "Developed secure internal web applications focusing on user management, authentication, and access control using React and Node.js.",
      "Automated backend audit processes and type validation using Python, reducing incorrect data updates by 35% and improving database integrity."
    ]
  }
];

export const publications = [
  {
    title: "Exploring the role of computer vision in product design and development",
    date: "March 2024",
    publisher: "Springer · Science Citation Index (SCI)",
    metrics: "574 Accesses · 12 Citations",
    description:
      "Research paper analyzing algorithmic computer vision frameworks, feature extraction pipelines, and spatial landmark modeling in automated product design and inspection workflows."
  }
];

export const skills = {
  Languages: ["Python", "JavaScript", "TypeScript", "SQL", "Java", "C++"],
  "Backend & Databases": [
    "Node.js",
    "Express",
    "GraphQL",
    "REST APIs",
    "Microservices",
    "MongoDB",
    "PostgreSQL",
    "Prisma ORM",
    "Redis",
    "FastAPI"
  ],
  "Frontend & Tools": [
    "React.js",
    "Next.js",
    "Tailwind CSS",
    "Gemini LLM (AIBridge)",
    "AWS",
    "Docker",
    "Linux",
    "Git/GitHub"
  ],
  "Core Competencies": [
    "High-Throughput Engines",
    "Log Parsing & Hash Maps",
    "Real-time Telemetry (WebSockets)",
    "Relational Schema Design & RBAC",
    "DSA & Problem Solving (500+ LeetCode)"
  ]
};

export const education = [
  {
    school: "Guru Nanak Dev Engineering College",
    meta: "BTech in Information Technology · 2021 — 2025",
    detail: "Gold Medalist · GPA: 9.6/10 (Highest Marks)"
  },
  {
    school: "Sacred Heart Convent School",
    meta: "ICSE 12th · Non-Medical · 2021",
    detail: "95.5%"
  }
];

export const achievements = [
  "BTech IT Gold Medalist & Best Student Award (Academic Excellency Award · 9.6/10 GPA)",
  "Best L2 Speaker @ Airtel Technical Symposium & Executive Keynote",
  "Execution Excellence Award @ Airtel for architecting high-impact automation systems",
  "Solved 500+ DSA problems on LeetCode · 6th campus rank on GeeksforGeeks",
  "Core Member & Tech Lead @ Google Developer Group (GDG)",
  "Published in Science Citation Index (SCI) Springer · 574 Accesses & 12 Citations",
  "Finalist, National-Level Technical Hackathon"
];

export const techLogos = [
  { name: "Python", slug: "python" },
  { name: "TypeScript", slug: "typescript" },
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Redis", slug: "redis" },
  { name: "Docker", slug: "docker" },
  { name: "Tailwind", slug: "tailwindcss" },
  { name: "Git", slug: "git" },
  { name: "Linux", slug: "linux" },
  { name: "AWS", slug: "amazonaws" }
];

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  audioSrc: string;
  visualizerType: "neon-spectrum" | "radar-oscilloscope" | "cyber-matrix" | "vintage-equalizer";
  duration: string;
  genre: string;
  vibe: string;
  accentColor: string;
  glowColor: string;
  bpm: number;
}

export const musicTracks: MusicTrack[] = [
  {
    id: "knock-knock",
    title: "Knock Knock",
    artist: "Jxggi",
    audioSrc: "/music/knock-knock.mp3",
    visualizerType: "neon-spectrum",
    duration: "2:55",
    genre: "Punjabi Drill / Hip-Hop",
    vibe: "High-Energy Flow",
    accentColor: "#a855f7",
    glowColor: "168, 85, 247",
    bpm: 140
  },
  {
    id: "eyes-on-me",
    title: "Eyes on Me",
    artist: "Sidhu Moosewala",
    audioSrc: "/music/eyes-on-me.mp3",
    visualizerType: "radar-oscilloscope",
    duration: "3:48",
    genre: "Punjabi Classic / Trap",
    vibe: "Unshakable Focus",
    accentColor: "#ef4444",
    glowColor: "239, 68, 68",
    bpm: 128
  },
  {
    id: "ceo",
    title: "CEO",
    artist: "Cheema Y",
    audioSrc: "/music/ceo.mp3",
    visualizerType: "cyber-matrix",
    duration: "3:12",
    genre: "Heavy Flow / Hip-Hop",
    vibe: "Executive Drive",
    accentColor: "#10b981",
    glowColor: "16, 185, 129",
    bpm: 132
  },
  {
    id: "all-eyez-on-me",
    title: "All Eyez on Me",
    artist: "2Pac",
    audioSrc: "/music/2pac-all-eyez-on-me.mp3",
    visualizerType: "vintage-equalizer",
    duration: "5:08",
    genre: "West Coast Hip-Hop",
    vibe: "Legendary Anthem",
    accentColor: "#f59e0b",
    glowColor: "245, 158, 11",
    bpm: 96
  }
];

export interface HighlightItem {
  id: string;
  title: string;
  event: string;
  category: string;
  summary: string;
  tags: string[];
  visualizerType: "award-trophy" | "gold-medal" | "speaker-waveform" | "ai-summit-matrix";
  accentColor: string;
  glowColor: string;
  linkedinUrl: string;
}

export const recentHighlights: HighlightItem[] = [
  {
    id: "hl-execution-excellence",
    title: "The Execution Excellence Award at Airtel",
    event: "Airtel Engineering Excellence",
    category: "Corporate Honors · Airtel",
    summary:
      "Awarded the Execution Excellence Award at Airtel for architecting and deploying high-impact automation platforms (SubseaOPS, Quality360, and high-throughput log validation engines) in active telecom production.",
    tags: ["Execution Excellence", "Software Engineering", "System Design", "Architecture"],
    visualizerType: "award-trophy",
    accentColor: "#f59e0b",
    glowColor: "245, 158, 11",
    linkedinUrl:
      "https://www.linkedin.com/posts/arshpreet8051_softwareengineering-systemdesign-architecture-activity-7489175604706254848-pA70?utm_source=share&utm_medium=member_desktop&rcm=ACoAADJDl2wB1-hK9Gp9fGQUIlZE5124sYGyWFs"
  },
  {
    id: "hl-gold-medal",
    title: "B.Tech IT Gold Medalist — 1st Rank & Highest Marks",
    event: "Graduation Day · GNDEC",
    category: "Academic Honors · 9.6 GPA",
    summary:
      "Received the Academic Excellence Gold Medal for securing the highest marks across the entire Information Technology batch with a 9.6/10 GPA, recognized during graduation convocation.",
    tags: ["BTech Gold Medalist", "Graduation Day", "1st Rank", "9.6 GPA"],
    visualizerType: "gold-medal",
    accentColor: "#eab308",
    glowColor: "234, 179, 8",
    linkedinUrl:
      "https://www.linkedin.com/posts/arshpreet8051_btech-goldmedalist-graduationday-activity-7402995616127094784-Diwp?utm_source=share&utm_medium=member_desktop&rcm=ACoAADJDl2wB1-hK9Gp9fGQUIlZE5124sYGyWFs"
  },
  {
    id: "hl-boardroom-speaker",
    title: "Delivered a Session as Speaker in 'Boardroom at Airtel'",
    event: "Airtel Technical Leadership",
    category: "Speaker Session · Leadership",
    summary:
      "Invited to deliver an executive technical session in the Boardroom at Airtel, presenting system design, career growth frameworks, and our automated root-cause validation architectures to teams.",
    tags: ["Speaker", "Boardroom at Airtel", "Career Growth", "Professional Learning"],
    visualizerType: "speaker-waveform",
    accentColor: "#a855f7",
    glowColor: "168, 85, 247",
    linkedinUrl:
      "https://www.linkedin.com/posts/arshpreet8051_professionaldevelopment-careergrowth-learning-activity-7455457732372910080-5w8o?utm_source=share&utm_medium=member_desktop&rcm=ACoAADJDl2wB1-hK9Gp9fGQUIlZE5124sYGyWFs"
  },
  {
    id: "hl-ai-summit",
    title: "Attended India AI Impact Summit",
    event: "India AI Impact Summit",
    category: "Industry Summit · Enterprise AI & LLMs",
    summary:
      "Engaged with AI researchers, engineers, and industry leaders exploring frontier Gemini & enterprise LLM pipelines, agentic workflows, and the future of AI infrastructure in India.",
    tags: ["India AI", "AI Impact Summit", "Gemini LLM", "Enterprise AI", "AI Agents"],
    visualizerType: "ai-summit-matrix",
    accentColor: "#06b6d4",
    glowColor: "6, 182, 212",
    linkedinUrl:
      "https://www.linkedin.com/posts/arshpreet8051_india-ai-aiimpactsummit-activity-7430582965140750336-JmXV?utm_source=share&utm_medium=member_desktop&rcm=ACoAADJDl2wB1-hK9Gp9fGQUIlZE5124sYGyWFs"
  }
];

export interface InterestItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  quote: string;
  description: string;
  assetPath: string;
  accentColor: string;
  glowColor: string;
  tags: string[];
}

export const interests: InterestItem[] = [
  {
    id: "challenger",
    category: "Dream Drive",
    title: "Dodge Challenger HEMI",
    subtitle: "V8 American Muscle & Timeless Lines",
    quote: "Form following raw mechanical power with zero apologies.",
    description:
      "Drawn to the unapologetic presence, rumbling exhaust note, and timeless aggressive stance finished in high-contrast Go Mango orange.",
    assetPath: "/interests/challenger.jpg",
    accentColor: "#ff5e00",
    glowColor: "255, 94, 0",
    tags: ["6.4L V8 HEMI", "Go Mango Orange", "Raw Mechanical Character"]
  },
  {
    id: "reacher",
    category: "Currently Watching",
    title: "Reacher",
    subtitle: "Methodical Deduction & Precision",
    quote: "Details matter. In an investigation, assumptions kill.",
    description:
      "Adore the laser-sharp deductive logic, unyielding moral compass, and zero-fluff approach to solving high-stakes puzzles.",
    assetPath: "/interests/reacher.jpg",
    accentColor: "#38bdf8",
    glowColor: "56, 189, 248",
    tags: ["Deductive Analysis", "Action Investigation", "High-Stakes Logic"]
  },
  {
    id: "sidhu",
    category: "Musical Inspiration",
    title: "Sidhu Moosewala",
    subtitle: "Fearless Voice · Cultural Icon",
    quote: "Respect is earned, never demanded.",
    description:
      "His raw authenticity, fearless storytelling, and unwavering identity in the face of everything resonates deeply. Real ones make their mark and don't apologize for it.",
    assetPath: "/interests/sidhu.jpg",
    accentColor: "#ef4444",
    glowColor: "239, 68, 68",
    tags: ["Authentic Voice", "Cultural Icon", "Punjabi Music"]
  }
];

export const inspirations = [
  {
    id: "linus",
    name: "Linus Torvalds",
    role: "Creator of Linux & Git · Kernel Architect",
    avatarIcon: "🐧",
    quote: "Talk is cheap. Show me the code.",
    systemTakeaway: "Pragmatic, zero-BS engineering. Code that solves real problems without architectural over-engineering.",
    applicationAtAirtel:
      "When building internal automation pipelines at Airtel Business, I prioritize lean, direct Python/Node services over bloated enterprise layers, ensuring reliable delivery and fast, transparent debugging.",
    principles: [
      "Simplicity over clever abstraction",
      "Fast iterations on real user pain",
      "Pragmatic systems over theoretical dogma"
    ],
    accentColor: "#38bdf8",
    glowRgb: "56, 189, 248",
    tag: "Pragmatic Systems"
  },
  {
    id: "karpathy",
    name: "Andrej Karpathy",
    role: "AI Scientist & Builder (OpenAI, Tesla)",
    avatarIcon: "🧠",
    quote: "Building from scratch is the only way to truly understand a system.",
    systemTakeaway: "Deconstruct black boxes down to bare first principles and reconstruct bottom-up.",
    applicationAtAirtel:
      "Applied this when architecting our Python RCA engine: instead of wrapping bloated libraries, I parsed raw router syslogs with optimized hash maps and batch regex, cutting runtimes from 3 days to 3 seconds with 92% precision.",
    principles: [
      "Zero black-box assumptions",
      "Understand every byte in the telemetry path",
      "Simplicity through fundamental mastery"
    ],
    accentColor: "#10b981",
    glowRgb: "16, 185, 129",
    tag: "First-Principles AI"
  },
  {
    id: "carmack",
    name: "John Carmack",
    role: "Legendary Systems Architect (id Software, Oculus)",
    avatarIcon: "⚡",
    quote: "Focus is a matter of deciding what things you're not going to do.",
    systemTakeaway: "Low-latency mechanical sympathy and ruthless elimination of unneeded layers.",
    applicationAtAirtel:
      "Drove SubseaOPS global telemetry architecture: discarded multi-tier polling hops for direct WebSocket segment diffs, rendering 60 FPS subsea cable health overlays across global international circuits.",
    principles: [
      "Sub-millisecond latency discipline",
      "Deterministic dataflow pipelines",
      "Ruthless elimination of architectural bloat"
    ],
    accentColor: "#f59e0b",
    glowRgb: "245, 158, 11",
    tag: "Low-Latency Systems"
  }
];

export interface ArchNode {
  id: string;
  label: string;
  step: string;
  tech: string;
  description: string;
  metric: string;
  iconType: "input" | "process" | "engine" | "db" | "api" | "ui" | "alert";
}

export interface SystemArchitecture {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  nodes: ArchNode[];
}

export const systemArchitectures: Record<"subseaops" | "rca", SystemArchitecture> = {
  subseaops: {
    id: "subseaops",
    title: "Airtel SubseaOPS Architecture",
    subtitle: "Real-time Telemetry, Spatial DB & Incident Mapping",
    summary:
      "Automated event ingestion pipeline connecting global undersea fiber monitoring probes directly to interactive NOC consoles.",
    nodes: [
      {
        id: "node-1",
        label: "Outage & Telemetry Probes",
        step: "01. Ingestion",
        tech: "SNMP / Syslog / REST Hooks",
        description:
          "Continuous ingest stream listening to optical transponders, BGP route flaps, and international subsea cable repeater alarms.",
        metric: "50k+ events/min",
        iconType: "input"
      },
      {
        id: "node-2",
        label: "Validation & Deduplication Engine",
        step: "02. Stream Processing",
        tech: "Node.js / Message Queue",
        description:
          "Filters transient line jitter, deduplicates simultaneous alarm storms, and verifies circuit ID boundaries.",
        metric: "< 15ms latency",
        iconType: "process"
      },
      {
        id: "node-3",
        label: "Real-time Core Backend",
        step: "03. State & Sync",
        tech: "Express / WebSockets / Redis",
        description:
          "Maintains synchronized state of all active global cable segments and pushes live diffs to connected NOC dispatchers.",
        metric: "100% active state",
        iconType: "engine"
      },
      {
        id: "node-4",
        label: "Spatial Cable Topology DB",
        step: "04. Data Layer",
        tech: "SQL / Spatial GIS Indexing",
        description:
          "Stores geo-spatial path coordinates, repeaters, landing stations, landing points, and historical latency logs.",
        metric: "Sub-millisecond query",
        iconType: "db"
      },
      {
        id: "node-5",
        label: "Interactive Subsea Map Console",
        step: "05. Frontend Dashboard",
        tech: "React / Leaflet / Tailwind",
        description:
          "High-density NOC dashboard with interactive global map, cable health markers, live latency overlays, and incident drilldowns.",
        metric: "60 FPS rendering",
        iconType: "ui"
      },
      {
        id: "node-6",
        label: "Automated SR & Escalation Router",
        step: "06. Operational Output",
        tech: "Webhooks / REST APIs",
        description:
          "Auto-generates service requests, notifies regional field crews, and tracks SLA compliance countdowns.",
        metric: "−10 min / SR",
        iconType: "alert"
      }
    ]
  },
  rca: {
    id: "rca",
    title: "Python RCA Validation Engine Architecture",
    subtitle: "High-Speed Syslog Parser, Hash Maps & Root Cause Classifier",
    summary:
      "Transforms unstructured multi-gigabyte router logs into verified root-cause classifications in under 3 seconds with 92% precision.",
    nodes: [
      {
        id: "node-1",
        label: "Unstructured Raw Syslogs",
        step: "01. Ingestion",
        tech: "Network Core Logs / Telecom Streams",
        description:
          "Multi-source syslog streams containing BGP state transitions, optical signal degradation, and interface errors.",
        metric: "GBs of raw logs",
        iconType: "input"
      },
      {
        id: "node-2",
        label: "Tokenizer & Fast Hash Map Parser",
        step: "02. Normalization",
        tech: "Python / Hash Maps / Batch Regex",
        description:
          "Extracts timestamps, interface identifiers (e.g. Gi0/1, HundredGigE), error codes, and alarm hierarchies into clean memory structures.",
        metric: "> 500k lines/sec",
        iconType: "process"
      },
      {
        id: "node-3",
        label: "Temporal Correlation Matrix",
        step: "03. Event Windowing",
        tech: "Python Sliding Windows / Pandas",
        description:
          "Groups cascading alarms occurring within a ±5-second burst to isolate primary root trigger from secondary symptom alarms.",
        metric: "Zero false cascades",
        iconType: "engine"
      },
      {
        id: "node-4",
        label: "Rule-Based & Algorithmic Classifier",
        step: "04. Root Cause Logic",
        tech: "Heuristic Trees + Precision Weights",
        description:
          "Scores root cause hypotheses against telecom domain rules (e.g. Fiber Cut vs SFP Transceiver Failure vs BGP Peer Reset).",
        metric: "92% verified precision",
        iconType: "db"
      },
      {
        id: "node-5",
        label: "Validation & Confidence Scorer",
        step: "05. Confidence Engine",
        tech: "FastAPI / Scoring Engine",
        description:
          "Generates a probabilistic confidence score, category tag, and identifies the exact offending line in the log trace.",
        metric: "Confidence 0–100%",
        iconType: "ui"
      },
      {
        id: "node-6",
        label: "Audit Report & Ticket Auto-Update",
        step: "06. System Output",
        tech: "JSON API / DB Exporter",
        description:
          "Emits instant root cause verdict, saving 3 days of manual log-reading per complex dispute ticket.",
        metric: "3 days → 3 sec",
        iconType: "alert"
      }
    ]
  }
};

export interface RcaSampleLog {
  id: string;
  name: string;
  rawLog: string;
  rootCause: string;
  confidence: number;
  category: string;
  suggestedAction: string;
  severity: "Critical" | "Major" | "Warning";
  executionTimeMs: number;
}

export const rcaSampleLogs: RcaSampleLog[] = [
  {
    id: "sample-1",
    name: "Optical Loss (DWDM Ch-14)",
    rawLog:
      "[2026-08-15 09:12:44.102] %DWDM-4-OPTICAL_LOS: Slot 3 Port 14 Rx power below threshold (-34.2 dBm < -22.0 dBm)\n[2026-08-15 09:12:44.118] %LINEPROTO-5-UPDOWN: Line protocol on Interface HundredGigE0/3/0/14, changed state to down\n[2026-08-15 09:12:44.140] %BGP-5-ADJCHANGE: neighbor 10.240.12.89 Down - Interface down",
    rootCause: "Physical Layer Optical Signal Loss (Fiber Degradation / Attenuation)",
    confidence: 96,
    category: "Optical Physical Layer",
    suggestedAction:
      "Dispatch OTDR field test on Subsea Cable Segment #4; switch traffic to redundant terrestrial ring.",
    severity: "Critical",
    executionTimeMs: 2.1
  },
  {
    id: "sample-2",
    name: "BGP Flapping (Interface Gi0/1)",
    rawLog:
      "[2026-08-15 10:04:12.883] %LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down\n[2026-08-15 10:04:14.210] %LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to up\n[2026-08-15 10:04:18.441] %BGP-3-NOTIFICATION: sent to neighbor 192.168.4.1 4/0 (hold timer expired)\n[2026-08-15 10:04:19.002] %BGP-5-ADJCHANGE: neighbor 192.168.4.1 Down - BGP hold timer expired",
    rootCause: "Interface Flapping / BGP Hold-Timer Expiration",
    confidence: 94,
    category: "Routing & Core Protocol",
    suggestedAction:
      "Apply 60s link dampening on Gi0/1 to prevent route oscillation; inspect peer MTU mismatch.",
    severity: "Major",
    executionTimeMs: 1.8
  },
  {
    id: "sample-3",
    name: "High CRC Error Burst",
    rawLog:
      "[2026-08-15 11:22:01.309] %ETH-4-CRCERR: Interface TenGigE0/1/0/2 CRC errors exceeded threshold: 1420 pkts/sec\n[2026-08-15 11:22:01.550] %IP-4-PACKET_DROP: Egress packet drops on queue 3 (SLA critical)\n[2026-08-15 11:22:02.100] %SYS-4-ALARM_ASSERT: CRC rate alarm triggered on port 2",
    rootCause: "Transceiver SFP+ Degradation / Patch Cable Damage",
    confidence: 89,
    category: "Hardware & Transceiver",
    suggestedAction:
      "Inspect optical patch cable for bend radius violation; schedule hot-swap of SFP+ module.",
    severity: "Warning",
    executionTimeMs: 2.6
  },
  {
    id: "sample-4",
    name: "Memory Exhaustion / Process Crash",
    rawLog:
      "[2026-08-15 12:45:10.012] %SYS-2-MALLOCFAIL: Memory allocation of 65536 bytes failed by process 214 (bgp_engine)\n[2026-08-15 12:45:10.190] %SYS-2-CHUNK_ALLOC: Out of memory pool in chunk manager\n[2026-08-15 12:45:11.004] %SYS-3-RESTART: Process bgp_engine terminated abnormally (SIGSEGV)",
    rootCause: "Memory Pool Exhaustion causing Control Plane Daemon Crash",
    confidence: 97,
    category: "Control Plane / OS",
    suggestedAction:
      "Trigger failover to standby Route Processor (RP2); capture core dump for vendor patch audit.",
    severity: "Critical",
    executionTimeMs: 1.9
  }
];
