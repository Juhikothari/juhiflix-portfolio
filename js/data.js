// Structured portfolio data sourced directly from Juhi Kothari's latest resume & portfolio

window.JUHIFLIX_DATA = {
  profile: {
    name: "Juhi Kothari",
    brand: "JUHIFLIX",
    headline: "AI/ML Engineer · Software & Data Developer · Published Researcher",
    location: "Bengaluru, India",
    email: "juhikthr@gmail.com",
    phone: "+91 6363669794",
    github: "https://github.com/Juhikothari",
    githubHandle: "github.com/Juhikothari",
    linkedin: "https://www.linkedin.com/in/juhi-kothari-b92236261/",
    linkedinHandle: "linkedin.com/in/juhi-kothari",
    resumeUrl: "assets/Juhi_Kothari_Resume.pdf",
    summary:
      "AI/ML Engineer with experience in software development, data engineering, and intelligent systems. Skilled in Python, Machine Learning, Computer Vision, and building AI-driven applications. Passionate about developing scalable AI solutions, LLM-powered workflows, data pipelines, and multi-agent systems for real-world production environments."
  },

  // 4 Cover Page Channels (replacing "Who's Watching?")
  channels: [
    {
      id: "about",
      number: "01",
      tag: "ORIGIN & ARSENAL",
      title: "About & Skills",
      subtitle: "Education, Core Tech Stack & Extra Skills",
      description:
        "9.28 CGPA in B.E. AI & ML, complete academic timeline, programming languages, LLM/RAG stack, data engineering tools, and extra leadership & IoT skills.",
      badge: "28+ Skills",
      accent: "linear-gradient(135deg, #e50914 0%, #7a0309 100%)",
      icon: "👤"
    },
    {
      id: "projects",
      number: "02",
      tag: "JUHIFLIX ORIGINALS",
      title: "Projects",
      subtitle: "Computer Vision, Multi-Agents & Deep Learning",
      description:
        "Explore YOLOv8 workplace monitoring, AuraTunes emotion-aware music AI, multi-agent retail optimization, image classification, and IoT sensor builds.",
      badge: "5 Builds",
      accent: "linear-gradient(135deg, #b20710 0%, #2a0a2e 100%)",
      icon: "🎬"
    },
    {
      id: "internships",
      number: "03",
      tag: "SEASON 1 & 2",
      title: "Internships",
      subtitle: "Société Générale GSC & Adversity",
      description:
        "Enterprise ETL pipelines, SQL & Python backend engineering at Société Générale, plus full-stack REST APIs & authentication modules at Adversity.",
      badge: "2 Roles",
      accent: "linear-gradient(135deg, #8b0000 0%, #0f2027 100%)",
      icon: "💼"
    },
    {
      id: "achievements",
      number: "04",
      tag: "AWARDS & PRESS",
      title: "Achievements",
      subtitle: "IEEE Publications, Awards & Certifications",
      description:
        "IEEE Xplore 2025 publication, 3 co-authored papers, iCREATE 2025 Best Paper Presentation, RNSIT Research Excellence Award, and 6 Infosys Springboard certs.",
      badge: "10+ Honors",
      accent: "linear-gradient(135deg, #c31432 0%, #240b36 100%)",
      icon: "🏆"
    }
  ],

  education: [
    {
      period: "2022 – 2026",
      institution: "RNS Institute of Technology, Bengaluru",
      degree: "Bachelor of Engineering – AI & ML (CSE)",
      score: "CGPA: 9.28 / 10.00",
      highlight: "Research Excellence Award recipient & published AI/ML researcher"
    },
    {
      period: "2021 – 2022",
      institution: "Christ Junior College, Bengaluru",
      degree: "Class XII (Pre-University / Senior Secondary)",
      score: "86%",
      highlight: "Science & Mathematics foundation"
    },
    {
      period: "2019 – 2020",
      institution: "Baldwin Co-Education Extension High School, Bengaluru",
      degree: "Class X (ICSE Secondary)",
      score: "90%",
      highlight: "Strong academic distinction"
    }
  ],

  skillCategories: [
    {
      id: "programming",
      title: "Programming Languages",
      category: "Core",
      items: ["Python", "C", "Object-Oriented Programming (OOPs)", "Julia"]
    },
    {
      id: "aiml",
      title: "AI, Machine Learning & Vision",
      category: "AI/ML",
      items: [
        "Machine Learning",
        "Deep Learning",
        "TensorFlow",
        "Scikit-learn",
        "Computer Vision",
        "YOLOv8",
        "OpenCV",
        "MediaPipe Face Mesh",
        "DeepFace"
      ]
    },
    {
      id: "llm",
      title: "LLM & Agentic Systems",
      category: "LLM",
      items: [
        "Prompt Engineering",
        "Retrieval-Augmented Generation (RAG)",
        "AI Automation",
        "Multi-Agent Systems"
      ]
    },
    {
      id: "data",
      title: "Data Engineering & Analytics",
      category: "Data",
      items: [
        "ETL Data Pipelines",
        "SQL & MySQL",
        "Dataset Curation",
        "Data Labeling",
        "Model Evaluation",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Prophet Forecasting",
        "Power BI",
        "Excel"
      ]
    },
    {
      id: "web",
      title: "Frameworks, Web & Design Tools",
      category: "Web & Tools",
      items: [
        "Streamlit",
        "Tkinter",
        "HTML5",
        "CSS3",
        "JavaScript",
        "REST APIs",
        "Authentication Modules",
        "Git & GitHub",
        "Figma"
      ]
    },
    {
      id: "systems",
      title: "Core CS & Systems",
      category: "Systems",
      items: [
        "Data Structures & Algorithms",
        "Database Management Systems (DBMS)",
        "Operating Systems",
        "Computer Networks"
      ]
    },
    {
      id: "extra",
      title: "Extra Skills, Hardware & Engineering Practices",
      category: "Extra Skills",
      isExtra: true,
      items: [
        "Agile & Scrum Workflows",
        "Code Reviews & Deployment",
        "Pipeline Debugging & Optimization",
        "Human-in-the-Loop AI Design",
        "Predictive Analytics & Pricing",
        "Arduino & IoT Sensors (DHT11, MQ3)",
        "Research Paper Writing & IEEE Presentation",
        "Cross-Functional Collaboration",
        "Problem Solving & Ownership"
      ]
    }
  ],

  internships: [
    {
      episode: "SEASON 2 · ENTERPRISE DATA & BACKEND",
      role: "Software Development Intern",
      company: "Société Générale Global Solution Centre",
      focus: "SQL · Python · ETL Pipelines · Agile Engineering",
      summary:
        "Built enterprise-grade backend applications and optimized ETL data workflows to guarantee quality, consistency, and reliability across business systems.",
      highlights: [
        "Developed backend applications and data processing solutions using SQL, Python, and data engineering principles to support enterprise data workflows.",
        "Built and optimized ETL pipelines for data extraction, transformation, validation, and integration, ensuring data quality and consistency across business systems.",
        "Applied data validation, debugging, and performance optimization techniques to improve pipeline efficiency, application reliability, and data processing workflows.",
        "Collaborated with cross-functional teams in an Agile environment, leveraging Git-based version control and software engineering best practices to deliver scalable, data-driven solutions."
      ],
      stack: ["Python", "SQL", "ETL Pipelines", "Data Validation", "Git", "Agile"]
    },
    {
      episode: "SEASON 1 · FULL-STACK PRODUCT ENGINEERING",
      role: "Full Stack Developer Intern",
      company: "Adversity",
      focus: "Frontend · Backend · REST APIs · Auth",
      summary:
        "Engineered responsive full-stack web applications, REST APIs, database operations, and authentication modules for production-ready releases.",
      highlights: [
        "Developed responsive full-stack web applications using modern frontend and backend technologies.",
        "Designed and integrated REST APIs, database operations, and authentication modules to build scalable applications.",
        "Collaborated with cross-functional teams to deliver production-ready features while following Agile development practices.",
        "Optimized application performance, enhanced user experience, and participated in code reviews and deployment workflows."
      ],
      stack: ["Full-Stack Web", "REST APIs", "Databases", "Authentication", "Performance", "Code Reviews"]
    }
  ],

  projects: [
    {
      id: "yolov8-misconduct",
      episode: "EPISODE 01 · COMPUTER VISION",
      category: "Computer Vision",
      title: "Employee Misconduct Detection & Gender Classification",
      subtitle: "Real-Time Workplace Monitoring with YOLOv8 & MediaPipe",
      match: "99% Match",
      year: "2025",
      shortDesc:
        "AI-powered workplace monitoring system combining YOLOv8 object detection, MediaPipe Face Mesh landmarking, and a live Streamlit inference dashboard.",
      bullets: [
        "Developed an AI-powered workplace monitoring system using YOLOv8 for real-time employee misconduct detection and gender classification.",
        "Built end-to-end computer vision pipelines including data preprocessing, annotation, model training, and performance evaluation.",
        "Integrated MediaPipe Face Mesh for facial landmark analysis and implemented behavior detection algorithms.",
        "Developed a Streamlit application for real-time inference, visualization, and monitoring of AI predictions.",
        "Optimized model performance through dataset curation, augmentation, and iterative experimentation."
      ],
      stack: ["Python", "YOLOv8", "OpenCV", "MediaPipe", "Streamlit", "TensorFlow"],
      github: "https://github.com/Juhikothari/Employee-MisconductDetection-GenderClassification-YOLOv8"
    },
    {
      id: "auratunes",
      episode: "EPISODE 02 · DEEP LEARNING & HCI",
      category: "Deep Learning",
      title: "AuraTunes – Emotion-Aware Music Recommendation",
      subtitle: "Facial Emotion Recognition + GoEmotions & DEAM Mapping",
      match: "97% Match",
      year: "2025",
      shortDesc:
        "Intelligent music recommendation engine detecting real-time facial emotions with DeepFace and mapping moods via GoEmotions and DEAM datasets.",
      bullets: [
        "Developed an intelligent music recommendation system using facial emotion recognition and deep learning.",
        "Integrated DeepFace for emotion detection and built an interactive Python-based interface using Tkinter.",
        "Designed an emotion-to-music mapping pipeline using GoEmotions and DEAM datasets, simulating recommendation workflows similar to human-in-the-loop AI systems."
      ],
      stack: ["Python", "DeepFace", "Tkinter", "OpenCV", "TensorFlow"],
      github: "https://github.com/Juhikothari/AuraTunes-Emotion-Based-Music-Recommender"
    },
    {
      id: "retail-multiagent",
      episode: "EPISODE 03 · MULTI-AGENT AI",
      category: "Multi-Agent & LLM",
      title: "Optimizing Retail Inventory with Multi-Agents",
      subtitle: "Dynamic Pricing, Redistribution & Prophet Forecasting",
      match: "98% Match",
      year: "2025",
      shortDesc:
        "Streamlit-powered multi-agent decision platform automating inventory redistribution, dynamic pricing, and predictive sales forecasting.",
      bullets: [
        "Built a Streamlit-powered multi-agent decision system for inventory redistribution, dynamic pricing optimization, and sales forecasting.",
        "Designed automated workflows for data-driven decision-making, enabling real-time inventory intelligence and predictive analytics.",
        "Implemented structured data pipelines for improving operational efficiency."
      ],
      stack: ["Python", "Streamlit", "Pandas", "Scikit-learn", "Linear Regression", "Prophet"],
      github: "https://github.com/Juhikothari/Optimizing-retail-inventory-with-multiagents"
    },
    {
      id: "image-classification",
      episode: "EPISODE 04 · SUPERVISED ML",
      category: "Deep Learning",
      title: "ML Model for Multi-Class Image Classification",
      subtitle: "TensorFlow & Scikit-learn Experimentation Pipeline",
      match: "95% Match",
      year: "2024",
      shortDesc:
        "Supervised machine learning & deep learning image classification pipelines with systematic preprocessing, training, and metric evaluation.",
      bullets: [
        "Developed supervised machine learning models for image classification using TensorFlow and Scikit-learn.",
        "Built data preprocessing pipelines, trained models, and evaluated performance using standard accuracy metrics, strengthening experience in ML experimentation and model evaluation workflow."
      ],
      stack: ["Python", "TensorFlow", "Scikit-learn", "NumPy", "Matplotlib"],
      github: "https://github.com/Juhikothari/P1-Implementation-of-ml-model-for-image-classification"
    },
    {
      id: "iot-sensor",
      episode: "EPISODE 05 · IOT & HARDWARE",
      category: "IoT",
      title: "Environmental & Alcohol Sensor Monitoring System",
      subtitle: "Arduino, DHT11 & MQ3 Real-Time Circuit",
      match: "93% Match",
      year: "2024",
      shortDesc:
        "Hardware-software monitoring prototype built with Arduino, DHT11 temperature/humidity sensor, and MQ3 alcohol gas sensor for live telemetry.",
      bullets: [
        "Developed an embedded circuit integrating Arduino, DHT11 temperature & humidity sensor, and MQ3 alcohol gas sensor.",
        "Streamed and displayed real-time environmental readings for safety and condition monitoring."
      ],
      stack: ["Arduino", "DHT11", "MQ3 Sensor", "Embedded C"],
      github: null
    }
  ],

  publications: [
    {
      venue: "IEEE Xplore (2025)",
      title: "Eagle Eye AI: Intelligent System for Suspicious Activity Detection",
      detail: "Published peer-reviewed research on real-time computer vision & intelligent surveillance."
    },
    {
      venue: "3 Published Research Papers",
      title: "Co-Author in AI, Machine Learning & Computer Vision",
      detail: "Co-authored 3 published research papers spanning intelligent detection, ML models, and optimization."
    }
  ],

  achievements: [
    {
      badge: "AWARD · RNSIT",
      title: "Research Excellence Award",
      org: "RNS Institute of Technology, Bengaluru",
      detail: "Received for outstanding research contribution in Artificial Intelligence and Machine Learning."
    },
    {
      badge: "BEST PAPER · iCREATE 2025",
      title: "Best Paper Presentation Award (Research Scholar Category)",
      org: "iCREATE 2025 Conference",
      detail:
        'Awarded for the paper "Enhancing Spectral Efficiency in Cell-Free Massive MIMO Systems Using K-Means++ Clustering and AP–UE Association".'
    }
  ],

  certifications: [
    { name: "Artificial Intelligence", issuer: "Infosys Springboard", tag: "AI" },
    { name: "Gen AI", issuer: "Infosys Springboard", tag: "Generative AI" },
    { name: "Machine Learning", issuer: "Infosys Springboard", tag: "ML" },
    { name: "Python", issuer: "Infosys Springboard", tag: "Programming" },
    { name: "Power BI", issuer: "Infosys Springboard", tag: "Analytics" },
    { name: "DBMS", issuer: "Infosys Springboard", tag: "Databases" }
  ]
};
