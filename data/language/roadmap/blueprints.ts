const languages = ["es", "fr", "hi", "gu"] as const;

export const blueprintContent: Record<string, Record<string, string>> = {
    en: {
        "roadmap.blueprints.ai": "AI Engineer",
        "roadmap.blueprints.frontend": "Frontend Creator",
        "roadmap.blueprints.fullstack": "Full-Stack Developer",
        "roadmap.blueprints.app": "App Developer",
        "roadmap.blueprints.backend": "Backend Developer",
        "roadmap.blueprints.devops": "DevOps Engineer",

        // Phases
        "roadmap.blueprints.phase1_foundations": "Phase 1: Foundations",
        "roadmap.blueprints.phase1_foundations_desc": "Master the building blocks.",
        "roadmap.blueprints.phase2_core_ml": "Phase 2: Core Machine Learning",
        "roadmap.blueprints.phase2_core_ml_desc": "Understand data and core algorithms.",
        "roadmap.blueprints.phase3_deep_learning": "Phase 3: Deep Learning",
        "roadmap.blueprints.phase3_deep_learning_desc": "Build and train neural networks.",
        "roadmap.blueprints.phase4_real_systems": "Phase 4: Real-World Systems",
        "roadmap.blueprints.phase4_real_systems_desc": "Deploy and maintain AI products.",

        "roadmap.blueprints.phase1_web_foundations": "Phase 1: Web Foundations",
        "roadmap.blueprints.phase1_web_foundations_desc":
            "Master the raw building blocks of the web.",
        "roadmap.blueprints.phase2_backend": "Phase 2: Backend Services",
        "roadmap.blueprints.phase2_backend_desc": "Create robust APIs and backend architecture.",
        "roadmap.blueprints.phase3_database": "Phase 3: Data & Databases",
        "roadmap.blueprints.phase3_database_desc": "Manage data with modern SQL and ORMs.",
        "roadmap.blueprints.phase4_system_design": "Phase 4: System Design",
        "roadmap.blueprints.phase4_system_design_desc": "Scale and deploy full-stack applications.",

        "roadmap.blueprints.phase2_javascript": "Phase 2: JavaScript Mastery",
        "roadmap.blueprints.phase2_javascript_desc": "Deep dive into JS and the DOM.",
        "roadmap.blueprints.phase3_framework": "Phase 3: Frontend Frameworks",
        "roadmap.blueprints.phase3_framework_desc": "Build complex UIs using React.",
        "roadmap.blueprints.phase4_professional_ui": "Phase 4: Professional UI Engineering",
        "roadmap.blueprints.phase4_professional_ui_desc":
            "Focus on architecture, performance, and accessibility.",

        "roadmap.blueprints.phase1_mobile_basics": "Phase 1: Mobile Basics",
        "roadmap.blueprints.phase1_mobile_basics_desc":
            "Learn core concepts of mobile app development.",

        "roadmap.blueprints.phase1_backend_basics": "Phase 1: Backend Basics",
        "roadmap.blueprints.phase1_backend_basics_desc":
            "The server-side logic required for robust APIs.",

        "roadmap.blueprints.phase1_devops_basics": "Phase 1: DevOps Basics",
        "roadmap.blueprints.phase1_devops_basics_desc":
            "Learn infrastructure as code and automated pipelines.",
    },
};

languages.forEach((lang) => {
    blueprintContent[lang] = { ...blueprintContent["en"] }; // fallback to en for now
});
