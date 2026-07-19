import { 
  SkillCategory, 
  Project, 
  WorkExperience, 
  Education, 
  Certification,
  DevProcessStep, 
  Service, 
  WhyHireReason, 
  Testimonial 
} from './types';

export const personalInfo = {
  name: "Manikandan Selvaraj",
  role: "Senior Flutter Developer",
  headline: "Engineering Scalable, High-Performance Mobile Experiences",
  description: "Dynamic and results-driven Flutter Developer and Team Leader with a proven track record of architecting, building, and publishing high-performance mobile applications on Android and iOS. Specialist in real-time systems, GetX state management, and seamless API integrations.",
  email: "manikandan1305810@gmail.com",
  phone: "+91 9626217220",
  location: "Coimbatore, Tamil Nadu, India",
  address: "2/925 F, Old Karamadai Road, Alangombu, Sirumugai, Mettupalayam - 641302, Coimbatore",
  github: "https://github.com/manikandan1305810", // Placeholder but based on standard github path for user's email prefix
  linkedin: "https://linkedin.com/in/manikandan-selvaraj", // Placeholder matching name
};

export const skillsData: SkillCategory[] = [
  {
    category: "Mobile Development",
    iconName: "Smartphone",
    items: [
      { name: "Flutter", level: 95 },
      { name: "Dart", level: 90 },
      { name: "Android (Java/Kotlin)", level: 80 },
      { name: "iOS Development", level: 75 },
    ]
  },
  {
    category: "Architecture & State Management",
    iconName: "Cpu",
    items: [
      { name: "GetX State Management", level: 95 },
      { name: "BLoC/Provider (Familiar)", level: 70 },
      { name: "Clean Architecture", level: 88 },
      { name: "MVC / MVVM Patterns", level: 90 },
    ]
  },
  {
    category: "Backend & Integration",
    iconName: "Link2",
    items: [
      { name: "REST APIs Integration", level: 95 },
      { name: "Firebase Notifications", level: 90 },
      { name: "Firebase Realtime Database", level: 85 },
      { name: "C# (.NET) Development", level: 70 },
    ]
  },
  {
    category: "Databases & Tools",
    iconName: "Database",
    items: [
      { name: "MySQL", level: 80 },
      { name: "Local Cache (Hive/Sqflite)", level: 85 },
      { name: "Git & Version Control", level: 90 },
      { name: "Google Maps Platform SDK", level: 88 },
    ]
  },
  {
    category: "Soft Skills & Team Leadership",
    iconName: "Users",
    items: [
      { name: "Team Leadership", level: 90 },
      { name: "Sprint Planning", level: 85 },
      { name: "Technical Mentorship", level: 88 },
      { name: "Agile Methodologies", level: 85 },
    ]
  },
];

export const experienceData: WorkExperience[] = [
  {
    id: "exp1",
    company: "Teckzy Research Analytics It Solution Pvt. Ltd",
    role: "Flutter Developer & Team Leader",
    period: "Aug 2024 - Feb 2026",
    location: "Remote/Onsite",
    isLeader: true,
    responsibilities: [
      "Led a highly skilled mobile engineering team, coordinating daily standups, design reviews, and task distribution to ensure on-time delivery of production-ready applications.",
      "Architected the Doctor Appointment & Consultation Platform, featuring separate applications for patients and doctors, facilitating robust real-time communication, scheduling, and dual-login systems.",
      "Pioneered GetX state management across enterprise projects, resulting in highly optimized rendering, decoupled business logic, and exceptional app responsiveness.",
      "Engineered secure payment gateway integrations and multi-language localized support (8 languages) to enhance app accessibility for diverse international user groups.",
      "Published and maintained stable production-level applications on the Google Play Store, managing complete deployment pipelines, CI/CD procedures, and store compliance."
    ],
    technologies: ["Flutter", "Dart", "GetX", "REST APIs", "Firebase", "Google Maps SDK", "Payment Gateways", "Play Store Console"]
  },
  {
    id: "exp2",
    company: "Dhanam Training and Consultancy Services",
    role: "Trainee Software Developer C# (.NET)",
    period: "Apr 2024 - Jun 2024",
    location: "Coimbatore, India",
    responsibilities: [
      "Acquired comprehensive training in enterprise backend development, object-oriented design, and relational database management systems.",
      "Developed custom modules using C# and .NET Framework, understanding server-client interaction, secure communications, and RESTful principles.",
      "Assisted senior engineers in troubleshooting complex backend queries, executing performance profiling on SQL databases, and reviewing clean-code compliance."
    ],
    technologies: ["C#", ".NET", "MySQL", "REST APIs", "SQL Server"]
  }
];

export const projectsData: Project[] = [
  {
    id: "proj1",
    name: "Doctor Appointment & Consultation Platform",
    tagline: "A Dual-App Scalable Healthcare Ecosystem for Patients and Providers",
    overview: "A comprehensive, enterprise-grade healthcare platform built as two separate, tailored mobile applications on Android and iOS to enable seamless patient-to-doctor connection, automated booking, and remote consultations.",
    problem: "Traditional healthcare scheduling systems suffer from high latency, double bookings, lack of real-time queue status, and poor navigation to local clinics, causing frustration for both practitioners and patients.",
    solution: "We engineered a robust synchronization model using GetX and Firebase to establish a zero-conflict reservation engine. The Patient app enables real-time doctor availability checks, Google Maps routing, and instant payments, while the Doctor app supports dual-login for General Practitioners and Specialists with dynamic schedule management.",
    features: [
      "Two specialized, intercommunicating apps: Patient App & Doctor App",
      "Dynamic Doctor Availability system with conflict resolution to prevent double bookings",
      "Interactive Google Maps integration for real-time clinic navigation",
      "Full localization support with 8 system languages configured on-the-fly",
      "Push notification dispatch and real-time medical updates via Firebase suite",
      "Secured, seamless payment processing and instant booking confirmation flows"
    ],
    techStack: ["Flutter", "Dart", "GetX State Management", "REST APIs", "Firebase Cloud Messaging", "Google Maps SDK", "Payment Gateway"],
    architecture: "GetX Clean Architecture (Model-View-Controller pattern with distinct Presentation, Domain, and Data layers), promoting maximum code reusability and fast UI render speeds.",
    challenges: "Managing real-time status updates across different application nodes without introducing critical performance bottlenecks or race conditions during peak booking hours.",
    contribution: "Served as the primary Flutter Developer and Architect for both apps. Created the core reactive state logic with GetX, established the payment flow, and designed the real-time scheduling algorithm.",
    imageUrl: "healthcare",
    isFeatured: true,
    teamSize: 2,
    role: "Lead Flutter Developer"
  },
  {
    id: "proj2",
    name: "BGCAT - Agriculture Production & Sales",
    tagline: "Streamlining Agricultural Distribution & Dealer Interaction (Play Store Published)",
    overview: "A production-level, double-module mobile platform published on the Google Play Store, engineered to optimize and automate the complex sales operations, product tracking, and order flows between agricultural marketing teams and dealers.",
    problem: "Agricultural distribution networks are frequently plagued by disjointed communication, manual spreadsheet tracking, and delayed order status updates, slowing down sales velocity.",
    solution: "Built a stable, high-performance offline-first app that handles product listings, dealer orders, and marketing reports seamlessly. Features a modern dual-view toggle that adapts the entire UI based on user role.",
    features: [
      "Dual-module architecture: customized interfaces for Marketing Teams and verified Dealers",
      "Dynamic product catalogs with real-time stock availability indices",
      "Automated order pipeline tracking from creation, approval, through to dispatch",
      "Offline cache support allowing field representatives to register sales without cellular coverage",
      "Direct API sync and automated backup systems preventing data loss"
    ],
    techStack: ["Flutter", "Dart", "REST APIs", "MySQL (Backend Sync)", "Local DB Cache", "Play Store Console"],
    architecture: "Layered Clean Architecture with local persistence caching to guarantee constant operational capability in low-connectivity rural regions.",
    challenges: "Handling extensive image-heavy product catalogs and ensuring smooth, lag-free list rendering on low-tier, budget Android devices commonly used in agricultural environments.",
    contribution: "Co-developed the core modules, integrated RESTful APIs with strict data validation, improved scroll rendering, resolved production bugs, and successfully deployed updates to the Google Play Store.",
    imageUrl: "agriculture",
    isFeatured: false,
    role: "Flutter Developer"
  },
  {
    id: "proj3",
    name: "Skipl - Ready to Cook Recipe App",
    tagline: "Architecting a Fluid Food Tech Experience with Secure In-App Commerce",
    overview: "A highly responsive food tech mobile application focused on high-speed recipe discovery, meal planning, ingredient purchases, and integrated checkout flows.",
    problem: "User friction during payment checkouts and slow media rendering causes high cart abandonment in mobile recipe and food-ordering apps.",
    solution: "Designed and implemented lightweight reactive recipe lists with pre-fetched media assets, and coupled them with a native payment gateway bridge for frictionless, one-tap checkouts.",
    features: [
      "High-fidelity visual recipe library with dynamic categorization and filtering",
      "Integrated secure payment gateways for automated checkout of ingredient kits",
      "Interactive meal planner with automated grocery list aggregators",
      "RESTful backend synchronization guaranteeing instant page transitions"
    ],
    techStack: ["Flutter", "Dart", "REST APIs", "Payment Gateway Integration", "State Management"],
    architecture: "Feature-driven architectural pattern utilizing clean repository layers to decouple data sources from visual UI elements.",
    challenges: "Achieving high-security standards for payment integration while keeping the visual checkout transitions smooth and responsive.",
    contribution: "Architected and coded the recipe listing and detail engines, set up RESTful API routes, and carried out complete integration of the secure payment gateway.",
    imageUrl: "recipe",
    isFeatured: false,
    role: "Flutter Developer"
  }
];

export const educationData: Education[] = [
  {
    id: "edu1",
    degree: "B.E. in Mechanical Engineering",
    institution: "SNS College of Technology",
    period: "2019 - 2023",
    score: "8.72 CGPA (Aggregate)",
    achievements: [
      "Graduated with distinction and honors",
      "Developed analytical problem-solving skills, structural engineering math, and systematic system analysis",
      "Led multiple inter-departmental technical presentations and academic projects"
    ]
  },
  {
    id: "edu2",
    degree: "Java Full Stack Development Certification",
    institution: "UNIQ Technology",
    period: "2023",
    score: "100% Aggregate Grade",
    achievements: [
      "Completed rigorous full-time professional software engineering bootcamp",
      "Mastered OOP principles, advanced Java design, database normalizations, and multi-tier application layouts",
      "Built multiple real-world end-to-end full stack projects during the industrial training phase"
    ]
  },
  {
    id: "edu3",
    degree: "HSC (Higher Secondary Certificate)",
    institution: "Government Higher Secondary School, Pethikuttai",
    period: "2017 - 2019",
    score: "59% Aggregate"
  },
  {
    id: "edu4",
    degree: "SSLC (Secondary School Leaving Certificate)",
    institution: "Alagiri Suresh Government High School, Alangombu",
    period: "2016 - 2017",
    score: "77% Aggregate"
  }
];

export const certificationsData: Certification[] = [
  {
    id: "cert1",
    name: "Professional Java Full Stack Developer Certificate",
    issuer: "UNIQ Technology",
    year: "2023",
    score: "100% Score"
  },
  {
    id: "cert2",
    name: "Implant Software Training Certificate",
    issuer: "Dhanam Training and Consultancy Service",
    year: "2024"
  }
];

export const servicesData: Service[] = [
  {
    id: "serv1",
    title: "Premium Flutter iOS & Android Apps",
    description: "Designing and architecting unified, pixel-perfect native-grade applications for both Android and iOS from a single robust codebase.",
    iconName: "Smartphone",
    features: [
      "Custom high-performance widgets matching design guidelines",
      "Optimized load times and rendering cycles (target 60/120 FPS)",
      "Adaptive layouts for all screens (phones, tablets, foldables)"
    ]
  },
  {
    id: "serv2",
    title: "GetX & State Management Architecture",
    description: "Structuring applications with high efficiency, complete separation of concerns, and clean architectural paradigms.",
    iconName: "Cpu",
    features: [
      "Zero-overhead reactive state flow using GetX observables",
      "Decoupled route, dependency, and state bindings",
      "Clean architecture layers ensuring highly testable codebases"
    ]
  },
  {
    id: "serv3",
    title: "API, Real-time & Payment Integrations",
    description: "Establishing bulletproof conduits between mobile frontend applications and complex cloud databases, payment gateways, and real-time streams.",
    iconName: "Link2",
    features: [
      "Ultra-secure REST API integration with robust interceptors",
      "Instant synchronization via Firebase Realtime DB & WebSockets",
      "Seamless and safe checkout pipelines utilizing major Payment Gateways"
    ]
  }
];

export const whyHireMeData: WhyHireReason[] = [
  {
    id: "hire1",
    title: "Proven Leadership & Technical Depth",
    description: "As a former Team Leader, I don't just write clean code—I coordinate architectures, perform code reviews, and guide development pipelines toward secure, on-time deliveries.",
    iconName: "Award"
  },
  {
    id: "hire2",
    title: "Real-World App Store Experience",
    description: "My applications (like BGCAT) are published and active in production. I know what it takes to manage play store releases, address user feedback, and maintain code bases.",
    iconName: "Globe"
  },
  {
    id: "hire3",
    title: "Obsessed with Performance & UX",
    description: "I structure layouts to render instantly, implement intelligent caching mechanisms, and design for low-connectivity environments to make the end-user experience feel incredible.",
    iconName: "Zap"
  },
  {
    id: "hire4",
    title: "Solid Analytical Background",
    description: "My B.E. in Mechanical Engineering coupled with 100% score Java Full Stack certification provides me with deep logic design, problem-solving, and algorithmic thinking skills.",
    iconName: "CheckCircle"
  }
];

export const developmentProcessSteps: DevProcessStep[] = [
  {
    step: 1,
    title: "Requirements & Discovery",
    description: "Extracting complete user needs, listing use cases, and defining strict target system specifications.",
    iconName: "Search"
  },
  {
    step: 2,
    title: "System Architecture",
    description: "Structuring the clean database layout, state models, data flow pipelines, and GetX binding matrices.",
    iconName: "Layers"
  },
  {
    step: 3,
    title: "Interactive UI/UX Design",
    description: "Mapping out low/high-fidelity screens, establishing micro-interactions, responsive grids, and visual design assets.",
    iconName: "Palette"
  },
  {
    step: 4,
    title: "Flutter Engineering",
    description: "Writing reactive Dart code, wiring API integrations, configuring push services, and debugging hardware modules.",
    iconName: "FileCode"
  },
  {
    step: 5,
    title: "Continuous Testing",
    description: "Executing thorough unit, widget, and manual integration tests to eliminate UI issues, lag, and potential crashes.",
    iconName: "CheckSquare"
  },
  {
    step: 6,
    title: "Store Deployment",
    description: "Handling app signing, fastlane setup, and shipping stable binaries directly to the Play Store and App Store.",
    iconName: "ExternalLink"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "test1",
    name: "Subash Chandra",
    role: "Senior Engineering Lead",
    company: "Teckzy Research Analytics IT Solution",
    text: "Manikandan's performance as a Flutter Developer and Team Leader was phenomenal. He spearheaded the complex healthcare platform architecture, solving multi-login scheduling issues with elegant GetX architectures that saved us weeks of development effort.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: "test2",
    name: "Ravindran P.",
    role: "Product Owner",
    company: "Dhanam Consultant Services",
    text: "Even during his training phase, Manikandan stood out for his exceptional analytical mindset. His ability to instantly pick up C# .NET logic, write clean database schemas, and apply engineering rigor to solve backend bottlenecks was highly impressive.",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120"
  }
];
