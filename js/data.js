/* ==========================================================================
   Central Portfolio Data Store (window.PortfolioData)
   Edit ONLY this file to update content across all 14 pages.
   Items marked [REPLACE ME] are placeholders awaiting your real info.
   ========================================================================== */

window.PortfolioData = {
  profile: {
    name: 'Bhavik',
    fullName: 'Bhavik',
    role: 'B.Tech Computer Science Engineering Student',
    university: 'Galgotias University',
    degree: 'B.Tech',
    branch: 'Computer Science and Engineering',
    location: 'Greater Noida, Uttar Pradesh, India',
    roles: [
      'Aspiring Software Engineer',
      'AI Enthusiast',
      'Cloud Computing Explorer',
      'Technology Enthusiast'
    ],
    tagline:
      'Building intelligent software systems, AI assistants, and modern full-stack web platforms.',
    bio: [
      'I am Bhavik, a Computer Science Engineering student at Galgotias University. I am passionate about technology, software development, artificial intelligence, cloud computing, and cybersecurity.',
      'I enjoy building innovative projects, exploring emerging technologies, solving real-world problems, and continuously expanding my technical knowledge.',
      'My ambition is to become a skilled software engineer and create impactful technology solutions.'
    ],
    careerGoal:
      'Become a professional software engineer and work with innovative technologies in AI, cloud computing, and software development.',
    email: '[REPLACE ME] your.email@example.com',
    phone: '[REPLACE ME] +91 98XXXXXXXX',
    resumeFile: 'assets/resume.pdf',
    avatar: 'assets/images/bhavik-hero.jpg',
    aboutPhoto: 'assets/images/bhavik-about.jpg',
    gallery: [
      {
        src: 'assets/images/bhavik-hero.jpg',
        alt: 'Bhavik outdoor portrait in teal shirt'
      },
      {
        src: 'assets/images/bhavik-about.jpg',
        alt: 'Bhavik standing portrait in maroon shirt'
      },
      {
        src: 'assets/images/bhavik-gallery-1.jpg',
        alt: 'Bhavik portrait in black shearling jacket'
      },
      {
        src: 'assets/images/bhavik-gallery-2.jpg',
        alt: 'Bhavik portrait in brown leather jacket'
      }
    ],
    socials: {
      github: 'https://github.com/YOUR_GITHUB',
      linkedin: 'https://linkedin.com/in/YOUR_LINKEDIN',
      twitter: 'https://x.com/YOUR_TWITTER',
      leetcode: 'https://leetcode.com/YOUR_LEETCODE'
    }
  },

  stats: [
    { label: 'Core Domains', value: 4, suffix: '+' },
    { label: 'Featured Builds', value: 2, suffix: '+' },
    { label: 'Technologies Used', value: 12, suffix: '+' },
    { label: 'Learning Drive', value: 100, suffix: '%' }
  ],

  strengths: [
    { label: 'Software Engineering', percent: 88 },
    { label: 'Artificial Intelligence', percent: 84 },
    { label: 'Cloud & Architecture', percent: 78 },
    { label: 'Cybersecurity Basics', percent: 74 }
  ],

  funFacts: [
    {
      frontTitle: 'Local AI Builder',
      frontTag: 'Offline-first AI',
      frontHint: 'Hover or tap to flip',
      backText:
        'Built JARVIS AI using local LLM inference via Ollama and offline speech recognition with Vosk—no cloud dependency required.'
    },
    {
      frontTitle: 'Full-Stack Explorer',
      frontTag: 'Modern Web',
      frontHint: 'Hover or tap to flip',
      backText:
        'Combines Python desktop tooling (PySide6) with modern web stacks like Next.js, TypeScript, Tailwind CSS, and Firebase.'
    },
    {
      frontTitle: 'Campus & Mindset',
      frontTag: 'Greater Noida',
      frontHint: 'Hover or tap to flip',
      backText:
        'Studying B.Tech CSE at Galgotias University while constantly experimenting with cloud computing and security concepts.'
    }
  ],

  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Galgotias University',
      location: 'Greater Noida, Uttar Pradesh, India',
      years: '[REPLACE ME] 2023 – 2027',
      grade: '[REPLACE ME] 8.5 CGPA',
      percent: 85,
      highlights: [
        'Core focus on Software Engineering, Artificial Intelligence, Cloud Computing, and Cybersecurity.',
        'Built hands-on systems including JARVIS AI desktop assistant and NEXMODE digital platform.',
        '[REPLACE ME] Relevant coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks.'
      ]
    },
    {
      degree: '[REPLACE ME] Senior Secondary (Class XII)',
      institution: '[REPLACE ME] Your Senior Secondary School',
      location: '[REPLACE ME] City, State, India',
      years: '[REPLACE ME] 2021 – 2023',
      grade: '[REPLACE ME] 90%',
      percent: 90,
      highlights: [
        '[REPLACE ME] Science stream with Mathematics and Computer Science.',
        '[REPLACE ME] Add academic distinction or coding club leadership here.'
      ]
    },
    {
      degree: '[REPLACE ME] Secondary School (Class X)',
      institution: '[REPLACE ME] Your High School',
      location: '[REPLACE ME] City, State, India',
      years: '[REPLACE ME] 2019 – 2021',
      grade: '[REPLACE ME] 92%',
      percent: 92,
      highlights: [
        '[REPLACE ME] Built early curiosity in computers, logic puzzles, and programming fundamentals.'
      ]
    }
  ],

  experience: [
    {
      id: 'exp-1',
      company: 'Independent Builder & Student Researcher',
      role: 'Software & AI Systems Developer',
      dates: 'Present',
      location: 'Greater Noida, India',
      summary:
        'Designing and shipping end-to-end software prototypes across desktop AI assistants and purpose-driven web platforms.',
      achievements: [
        'Architected JARVIS AI, an offline-capable desktop voice assistant combining PySide6 GUI, Vosk speech-to-text, Ollama local LLMs, and SQLite memory.',
        'Developed NEXMODE, a modern full-stack digital platform using Next.js, TypeScript, Tailwind CSS, and Firebase.',
        'Explored cloud deployment workflows, authentication, and secure coding patterns.'
      ],
      tech: ['Python', 'PySide6', 'Ollama', 'Vosk', 'SQLite', 'Next.js', 'TypeScript', 'Firebase']
    },
    {
      id: 'exp-2',
      company: '[REPLACE ME] Tech Internship / Club',
      role: '[REPLACE ME] Software Engineering Intern',
      dates: '[REPLACE ME] Summer 2025',
      location: '[REPLACE ME] Remote / Hybrid',
      summary:
        'Replace this entry with your internship, open-source contribution, or university technical club role.',
      achievements: [
        '[REPLACE ME] Collaborated on full-stack web features and REST API integrations.',
        '[REPLACE ME] Improved page performance, accessibility, and automated testing coverage.',
        '[REPLACE ME] Documented deployment workflows and mentored junior peers.'
      ],
      tech: ['React', 'Node.js', 'Git', 'Docker', 'Cloud']
    },
    {
      id: 'exp-3',
      company: '[REPLACE ME] Hackathon / Open Source Team',
      role: '[REPLACE ME] AI & Cloud Contributor',
      dates: '[REPLACE ME] 2024',
      location: '[REPLACE ME] Greater Noida, India',
      summary:
        'Replace this entry with hackathon teamwork or campus technical event contributions.',
      achievements: [
        '[REPLACE ME] Built and pitched a working AI prototype within a 24–36 hour sprint.',
        '[REPLACE ME] Designed database schema and cloud-backed API endpoints.'
      ],
      tech: ['Python', 'Cloud', 'Cybersecurity', 'Tailwind CSS']
    }
  ],

  projects: [
    {
      id: 'jarvis-ai',
      title: 'JARVIS AI',
      category: 'AI',
      year: '2025',
      featured: true,
      summary: 'AI-powered desktop assistant with voice recognition and local LLM reasoning.',
      description:
        'JARVIS AI is a privacy-friendly, AI-powered desktop assistant built to automate daily computer tasks and provide natural conversational interaction directly on the desktop without relying exclusively on cloud APIs.',
      problem:
        'Most desktop voice assistants send every audio snippet to remote servers, creating latency, internet dependency, and privacy concerns.',
      solution:
        'Combined Vosk for lightweight offline speech recognition, Ollama for running local language models, PySide6 for a responsive native Qt interface, and SQLite for persistent task and conversation history.',
      highlights: [
        'Offline voice command capture and intent routing using Vosk.',
        'Local LLM responses powered by Ollama for privacy and low latency.',
        'Custom PySide6 desktop interface with real-time status feedback.',
        'Persistent SQLite storage for user preferences, notes, and logs.'
      ],
      tech: ['Python', 'PySide6', 'Ollama', 'Vosk', 'SQLite'],
      image: 'assets/images/project-jarvis.svg',
      live: '',
      repo: 'https://github.com/YOUR_GITHUB/jarvis-ai'
    },
    {
      id: 'nexmode',
      title: 'NEXMODE',
      category: 'Web',
      year: '2025',
      featured: true,
      summary: 'AI-driven, purpose-based digital platform built with Next.js and Firebase.',
      description:
        'NEXMODE is an AI-driven, purpose-based digital platform designed to help users organize intentional workflows, streamline focus, and interact with intelligent digital tools inside a fast, responsive web experience.',
      problem:
        'Generic productivity apps overwhelm users with noisy dashboards instead of adapting to a user’s current purpose and mode of work.',
      solution:
        'Built a modular Next.js and TypeScript frontend styled with Tailwind CSS, backed by Firebase for real-time authentication, cloud persistence, and smooth state synchronization.',
      highlights: [
        'Type-safe full-stack architecture using Next.js and TypeScript.',
        'Clean, responsive UI crafted with Tailwind CSS utility tokens.',
        'Real-time data sync and user authentication powered by Firebase.',
        'Purpose-driven workflows tailored for focused execution.'
      ],
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
      image: 'assets/images/project-nexmode.svg',
      live: 'https://nexmode.example.com',
      repo: 'https://github.com/YOUR_GITHUB/nexmode'
    },
    {
      id: 'cloud-security-lab',
      title: '[REPLACE ME] Cloud & Security Monitor',
      category: 'Cloud',
      year: '2025',
      featured: true,
      summary: '[REPLACE ME] Starter showcase slot for a cloud computing or cybersecurity project.',
      description:
        '[REPLACE ME] Replace this entry in js/data.js with your next cloud computing, cybersecurity, or software engineering project—such as a network scanner, cloud deployment pipeline, or vulnerability checker.',
      problem:
        '[REPLACE ME] Describe the real-world engineering or security challenge this project solves.',
      solution:
        '[REPLACE ME] Describe your architecture, cloud services, and verification approach.',
      highlights: [
        '[REPLACE ME] Automated health checks and log inspection.',
        '[REPLACE ME] Containerized deployment and security hardening.'
      ],
      tech: ['Python', 'Linux', 'Cloud', 'Cybersecurity'],
      image: 'assets/images/project-placeholder.svg',
      live: '',
      repo: 'https://github.com/YOUR_GITHUB'
    }
  ],

  achievements: [
    {
      title: 'Built JARVIS AI Desktop Assistant',
      year: '2025',
      metric: 1,
      metricLabel: 'End-to-End Local AI System',
      description:
        'Engineered a complete offline-capable voice assistant integrating PySide6, Vosk, Ollama, and SQLite.',
      icon: 'cpu'
    },
    {
      title: 'Launched NEXMODE Platform',
      year: '2025',
      metric: 4,
      metricLabel: 'Modern Cloud & Web Layers',
      description:
        'Designed and built an AI-driven purpose-based digital platform using Next.js, TypeScript, Tailwind CSS, and Firebase.',
      icon: 'rocket'
    },
    {
      title: '[REPLACE ME] Hackathon / Coding Milestone',
      year: '2025',
      metric: 150,
      metricLabel: 'DSA Problems Solved',
      description:
        '[REPLACE ME] Add your hackathon placement, LeetCode streak, or university competition award here.',
      icon: 'trophy'
    },
    {
      title: '[REPLACE ME] Dean’s List / Academic Recognition',
      year: '2024',
      metric: 90,
      metricLabel: 'Percentile Score',
      description:
        '[REPLACE ME] Add any scholarship, academic merit, or Galgotias University event recognition here.',
      icon: 'award'
    }
  ],

  certifications: [
    {
      name: '[REPLACE ME] AWS Cloud Practitioner / Cloud Fundamentals',
      issuer: 'AWS / Cloud Provider',
      date: '[REPLACE ME] 2025',
      credentialId: '[REPLACE ME] CERT-CLOUD-001',
      link: '#',
      image: 'assets/images/cert-placeholder.svg'
    },
    {
      name: '[REPLACE ME] Artificial Intelligence & Python Foundations',
      issuer: 'Coursera / Google',
      date: '[REPLACE ME] 2025',
      credentialId: '[REPLACE ME] CERT-AI-002',
      link: '#',
      image: 'assets/images/cert-placeholder.svg'
    },
    {
      name: '[REPLACE ME] Introduction to Cybersecurity',
      issuer: 'Cisco / ISC2',
      date: '[REPLACE ME] 2024',
      credentialId: '[REPLACE ME] CERT-SEC-003',
      link: '#',
      image: 'assets/images/cert-placeholder.svg'
    },
    {
      name: '[REPLACE ME] Full-Stack TypeScript & Next.js',
      issuer: 'Online Academy',
      date: '[REPLACE ME] 2024',
      credentialId: '[REPLACE ME] CERT-WEB-004',
      link: '#',
      image: 'assets/images/cert-placeholder.svg'
    }
  ],

  skills: [
    {
      category: 'Languages & Web',
      items: [
        { name: 'Python', level: 90 },
        { name: 'TypeScript', level: 82 },
        { name: 'JavaScript (ES6+)', level: 85 },
        { name: 'HTML5 & CSS3', level: 88 },
        { name: 'Tailwind CSS', level: 86 }
      ]
    },
    {
      category: 'AI & Desktop',
      items: [
        { name: 'Ollama (Local LLMs)', level: 84 },
        { name: 'Vosk Speech Recognition', level: 80 },
        { name: 'PySide6 (Qt GUI)', level: 82 },
        { name: 'Prompt Engineering', level: 86 }
      ]
    },
    {
      category: 'Frameworks & Cloud',
      items: [
        { name: 'Next.js', level: 84 },
        { name: 'Firebase', level: 80 },
        { name: 'SQLite & Databases', level: 82 },
        { name: 'Cloud Computing Concepts', level: 76 }
      ]
    },
    {
      category: 'Security & Engineering',
      items: [
        { name: 'Cybersecurity Fundamentals', level: 74 },
        { name: 'Git & GitHub', level: 85 },
        { name: 'Problem Solving & DSA', level: 80 },
        { name: 'System Design Basics', level: 75 }
      ]
    }
  ],

  techStackBadges: [
    { name: 'Python', tag: 'AI & Desktop' },
    { name: 'PySide6', tag: 'GUI' },
    { name: 'Ollama', tag: 'Local LLM' },
    { name: 'Vosk', tag: 'Speech AI' },
    { name: 'SQLite', tag: 'Storage' },
    { name: 'Next.js', tag: 'React' },
    { name: 'TypeScript', tag: 'Typed JS' },
    { name: 'Tailwind CSS', tag: 'Styling' },
    { name: 'Firebase', tag: 'Cloud DB' },
    { name: 'HTML5', tag: 'Semantic' },
    { name: 'CSS3', tag: 'Animations' },
    { name: 'Cybersecurity', tag: 'SecOps' }
  ],

  testimonials: [
    {
      name: '[REPLACE ME] Faculty Mentor',
      role: 'Professor, Galgotias University',
      quote:
        '[REPLACE ME] Bhavik demonstrates strong curiosity in software engineering and AI systems, consistently turning complex ideas into working prototypes.'
    },
    {
      name: '[REPLACE ME] Teammate / Collaborator',
      role: 'B.Tech CSE Peer',
      quote:
        '[REPLACE ME] Collaborating with Bhavik on full-stack and AI builds is seamless—he brings clean structure, persistence, and a sharp problem-solving mindset.'
    },
    {
      name: '[REPLACE ME] Project Reviewer',
      role: 'Senior Developer / Mentor',
      quote:
        '[REPLACE ME] From offline voice assistants like JARVIS AI to web platforms like NEXMODE, Bhavik shows genuine ownership across the entire stack.'
    }
  ],

  blogPosts: [
    {
      title: 'Building an Offline Desktop Voice Assistant with Ollama & Vosk',
      date: '2025',
      readTime: '5 min read',
      tag: 'AI Engineering',
      excerpt:
        'Lessons learned while wiring Vosk speech recognition, local LLM inference through Ollama, and SQLite memory inside a PySide6 desktop app.'
    },
    {
      title: 'Designing Purpose-Driven Interfaces in NEXMODE with Next.js',
      date: '2025',
      readTime: '4 min read',
      tag: 'Full-Stack Web',
      excerpt:
        'How TypeScript, Tailwind CSS, and Firebase work together to deliver focused, low-friction user experiences.'
    },
    {
      title: 'Why Cloud Computing & Cybersecurity Belong Together for CSE Students',
      date: '2025',
      readTime: '6 min read',
      tag: 'Cloud & Security',
      excerpt:
        'Practical notes on securing APIs, managing authentication, and thinking about threat models early in every project.'
    }
  ]
};
