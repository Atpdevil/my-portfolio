import {
    css,
    github,
    html,
    javascript,
    nextjs,
    nodejs,
    react,
    contact,
    tailwindcss,
    linkedin,
    typescript,
    git,
    pricewise,
    mongodb,
    swagger,
    summiz,
    java,
    snapgram,
    car,
    express,
    rfid,
    cctv,
    c,
    cpp,
    python,
    flask,
    arduino,
    rfidSkill,
    serial,
    yolov8,
    opencv,
    objectTracking,
    groq,
    sqlite,
    linux,
    vscode
} from "../assets/icons";

export const skills = [
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: java,
        name: "Java",
        type: "Programming",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: swagger,
        name: "Swagger",
        type: "Database",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: express,
        name: "Express.js",
        type: "Backend",
    },
    {
        imageUrl: c,
        name: "C",
        type: "Programming",
    },
    {
        imageUrl: cpp,
        name: "C++",
        type: "Programming",
    },
    {
        imageUrl: python,
        name: "Python",
        type: "Programming",
    },
    {
        imageUrl: flask,
        name: "Flask",
        type: "Web/Frameworks",
    },
    {
        imageUrl: arduino,
        name: "Arduino",
        type: "Embedded Systems/IoT",
    },
    {
        imageUrl: rfidSkill,
        name: "RFID (MFRC522)",
        type: "Embedded Systems/IoT",
    },
    {
        imageUrl: serial,
        name: "Serial Communication",
        type: "Embedded Systems/IoT",
    },
    {
        imageUrl: yolov8,
        name: "YOLOv8",
        type: "AI/ML",
    },
    {
        imageUrl: opencv,
        name: "OpenCV",
        type: "AI/ML",
    },
    {
        imageUrl: objectTracking,
        name: "Object Tracking",
        type: "AI/ML",
    },
    {
        imageUrl: groq,
        name: "LLM APIs (Groq)",
        type: "AI/ML",
    },
    {
        imageUrl: sqlite,
        name: "SQLite",
        type: "Databases",
    },
    {
        imageUrl: linux,
        name: "Linux",
        type: "Developer Tools",
    },
    {
        imageUrl: vscode,
        name: "VS Code",
        type: "Developer Tools",
    }
];

export const experiences = [
    {
        title: " Software Development Trainee",
        company_name: "Aeroaspire - Tech startup",
        date: "Sep 2025 - Oct 2025",
        link: 'https://drive.google.com/file/d/14IMSyJePEE36ZaF4iVnK6wjetruFLJCv/view?usp=sharing',
        points: [
            "Built production-ready features as part of a 5-week hands-on training sprint covering core software development concepts.",
            "Developed full-stack web applications using React/TypeScript (frontend), Flask/Python (backend), SQLite (database), and Docker (containerization).",
            "Collaborated with mentors and team members to complete assigned mini-projects and meet weekly performance goals.",
        ],
    }
];

export const hackathons = [
    {
        title: "2nd Place, 404: Limits Not Found",
        organizer: "BMSCE",
        date: "27-28 March 2026",
        link: "https://www.linkedin.com/posts/gokul-k-1b5123291_hackathon-firstwin-buildtheimpossible-ugcPost-7447985261537329152-Btd-/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEas01kBeqbrrYEyuNyjau-wJH3VBEYiFPg",
        points: [
            'Built Smart CCTV in 24 hours, themed "Build the Impossible".',
        ],
    },
    
    {
        title: "2nd Place, Capture the Flag",
        organizer: "JSS Navotthana",
        date: "10-11 April 2026",
        link: "https://www.linkedin.com/posts/gokul-k-1b5123291_hackathon-ctf-teamwork-activity-7453678263153008640-1y3I?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEas01kBeqbrrYEyuNyjau-wJH3VBEYiFPg",
        points: [
            "24-hour national-level offline hackathon.",
        ],
    },
];

export const education = [
    {
        institution: "AMC Engineering College, Bengaluru, Karnataka",
        degree: "B.E. in Computer Science and Engineering",
        date: "2023 – 2027",
    },
    {
        institution: "Krupanidhi PU College, Bengaluru, Karnataka",
        degree: "PCMB in Science",
        date: "2021 - 2023",
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/Atpdevil',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/gokul-k-1b5123291',
    },
    {
        name: 'Instagram',
        iconUrl: snapgram,
        link: 'https://www.instagram.com/_gokulkrishna.s',
    }
];

export const projects = [
    {
        iconUrl: rfid,
        theme: 'btn-back-yellow',
        name: 'RFID Based Vending Machine',
        tech: 'Arduino Mega 2560, MFRC522 (RFID), Node.js, Express, SQLite, Arduino C++, I2C LCD',
        description: [
            'Built an offline RFID-token vending system that validates tokens and dispenses items without any internet dependency, solving UPI failures in low-connectivity areas.',
            'Developed end-to-end modules for RFID authentication, motor-driven dispensing, keypad item selection, and a Node.js backend with SQLite for real-time balance tracking and recharge.'
        ],
        link: 'https://omni-vend.vercel.app/',
        github: 'https://github.com/Atpdevil/omni-vend',
    },
    {
        iconUrl: cctv,
        theme: 'btn-back-pink',
        name: 'Smart CCTV - 2nd Place, BMSCE "404: Limits Not Found" Hackathon (Mar 2026)',
        tech: 'Python, Flask, OpenCV, YOLOv8, ByteTrack, TorchReID, SQLite, Groq LLM, Vanilla JS',
        description: [
            'Built an AI-powered multi-camera surveillance dashboard with real-time YOLOv8 object detection, ByteTrack tracking, and cross-camera re-identification using OSNet-AIN.',
            'Added browser-drawn restricted zones with intrusion alerts, natural-language forensic search over recorded events, clip playback, and a one-click lockdown mode.'
        ],
        link: 'https://smart-cctv-hackathon.vercel.app/',
        github: 'https://github.com/Atpdevil/smart_cctv',
    },
    {
        iconUrl: car,
        theme: 'btn-back-green',
        name: 'EVry Charge',
        tech: 'Next.js, React, Node.js, Zustand, Google Maps API, CSS',
        description: [
            'Built a dual-role EV charging platform enabling users to find chargers, book slots, and manage wallets, while hosts add stations and track earnings.',
            'Developed end-to-end modules for authentication, booking, maps, and wallet flows using Next.js and Zustand.'
        ],
        link: 'https://evrycharge.vercel.app/',
        github: 'https://github.com/Atpdevil/EVryCharge',
    },
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'Gaming Masters',
        tech: 'JavaScript, React.js, HTML, CSS, Node.js',
        description: [
            'Created browser-based games optimized for mobile and desktop, with real-time interactions and improved state handling.'
        ],
        link: 'https://gaming-masters.vercel.app/',
        github: 'https://github.com/Atpdevil/gaming-masters',
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-blue',
        name: 'Insight Tracker',
        description: 'Built an AI-powered tracker showing URL changes, alerts, and logs with auto-refresh.',
        link: 'https://ai-insight-tracker.vercel.app/',
        github: 'https://github.com/Atpdevil/Insight-Tracker',
    }
];

export { annotations } from "./annotations";