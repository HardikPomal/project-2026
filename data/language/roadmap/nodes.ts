const languages = ["es", "fr", "hi", "gu"] as const;

export const nodesContent: Record<string, Record<string, string>> = {
    en: {
        // AI Nodes
        "roadmap.nodes.ai_python_basics": "Python Basics",
        "roadmap.nodes.ai_python_basics_desc": "Learn Python syntax, variables, and control flow.",
        "roadmap.nodes.ai_git_cli": "Git & CLI",
        "roadmap.nodes.ai_git_cli_desc": "Version control and terminal navigation.",
        "roadmap.nodes.ai_math_ml": "Math for ML",
        "roadmap.nodes.ai_math_ml_desc": "Linear algebra and calculus fundamentals.",
        "roadmap.nodes.ai_stats": "Statistics",
        "roadmap.nodes.ai_stats_desc": "Probability and statistical analysis.",
        "roadmap.nodes.ai_numpy_pandas": "Numpy & Pandas",
        "roadmap.nodes.ai_numpy_pandas_desc": "Data manipulation and array operations.",
        "roadmap.nodes.ai_preprocessing": "Data Preprocessing",
        "roadmap.nodes.ai_preprocessing_desc": "Cleaning and preparing data for models.",
        "roadmap.nodes.ai_supervised": "Supervised Learning",
        "roadmap.nodes.ai_supervised_desc": "Classification and regression algorithms.",
        "roadmap.nodes.ai_neural_networks": "Neural Networks",
        "roadmap.nodes.ai_neural_networks_desc": "Perceptrons, backpropagation, and deep layers.",
        "roadmap.nodes.ai_pytorch_tf": "PyTorch / TensorFlow",
        "roadmap.nodes.ai_pytorch_tf_desc": "Deep learning frameworks in practice.",
        "roadmap.nodes.ai_cnn_rnn": "CNNs & RNNs",
        "roadmap.nodes.ai_cnn_rnn_desc": "Computer vision and sequence models.",
        "roadmap.nodes.ai_apis": "Model APIs",
        "roadmap.nodes.ai_apis_desc": "Serving AI models as REST APIs.",
        "roadmap.nodes.ai_mlops": "MLOps",
        "roadmap.nodes.ai_mlops_desc": "Deployment, monitoring, and pipelines.",

        // Frontend
        "roadmap.nodes.fe_html": "Semantic HTML",
        "roadmap.nodes.fe_html_desc": "Building structure with accessible HTML5.",
        "roadmap.nodes.fe_css": "Modern CSS",
        "roadmap.nodes.fe_css_desc": "Layouts, flexbox, grid, and animations.",
        "roadmap.nodes.fe_responsive": "Responsive Design",
        "roadmap.nodes.fe_responsive_desc": "Media queries and mobile-first approach.",
        "roadmap.nodes.fe_git": "Git Fundamentals",
        "roadmap.nodes.fe_git_desc": "Collaborating with Git and GitHub.",
        "roadmap.nodes.fe_dom": "DOM Manipulation",
        "roadmap.nodes.fe_dom_desc": "Interacting with the browser using JS.",
        "roadmap.nodes.fe_es6": "ES6+ JavaScript",
        "roadmap.nodes.fe_es6_desc": "Arrow functions, destructuring, promises.",
        "roadmap.nodes.fe_async": "Async JS & APIs",
        "roadmap.nodes.fe_async_desc": "Fetching data and handling async operations.",
        "roadmap.nodes.fe_react": "React Fundamentals",
        "roadmap.nodes.fe_react_desc": "Components, JSX, and Hooks.",
        "roadmap.nodes.fe_state": "Advanced State",
        "roadmap.nodes.fe_state_desc": "Context API, Zustand, or Redux.",
        "roadmap.nodes.fe_perf_a11y": "Performance & A11y",
        "roadmap.nodes.fe_perf_a11y_desc": "Optimizing web vitals and accessibility.",
        "roadmap.nodes.fe_architecture": "Frontend Architecture",
        "roadmap.nodes.fe_architecture_desc": "Design systems and scalable patterns.",

        // Fullstack
        "roadmap.nodes.fs_web_foundations": "Web Foundations",
        "roadmap.nodes.fs_web_foundations_desc": "HTML, CSS, and basic JavaScript.",
        "roadmap.nodes.fs_git": "Git Basics",
        "roadmap.nodes.fs_git_desc": "Version control essentials.",
        "roadmap.nodes.fs_node": "Node.js Basics",
        "roadmap.nodes.fs_node_desc": "Server-side JavaScript environment.",
        "roadmap.nodes.fs_apis": "Building APIs",
        "roadmap.nodes.fs_apis_desc": "Creating REST APIs with Express.",
        "roadmap.nodes.fs_auth": "Authentication",
        "roadmap.nodes.fs_auth_desc": "JWT, sessions, and OAuth.",
        "roadmap.nodes.fs_sql": "SQL Databases",
        "roadmap.nodes.fs_sql_desc": "Relational data and queries.",
        "roadmap.nodes.fs_schema": "Database Modeling",
        "roadmap.nodes.fs_schema_desc": "Designing scalable database schemas.",
        "roadmap.nodes.fs_orm": "ORMs (Prisma)",
        "roadmap.nodes.fs_orm_desc": "Interacting with databases safely.",
        "roadmap.nodes.fs_caching": "Caching & Redis",
        "roadmap.nodes.fs_caching_desc": "Improving performance with caching layers.",
        "roadmap.nodes.fs_scaling": "System Scaling",
        "roadmap.nodes.fs_scaling_desc": "Microservices, load balancing, and queues.",
        "roadmap.nodes.fs_deployment": "Deployment & CI/CD",
        "roadmap.nodes.fs_deployment_desc": "Docker, CI/CD pipelines, and hosting.",

        // App
        "roadmap.nodes.app_foundations": "App Foundations",
        "roadmap.nodes.app_foundations_desc": "Basics of mobile environments.",

        // Backend
        "roadmap.nodes.backend_foundations": "Backend Foundations",
        "roadmap.nodes.backend_foundations_desc": "Server architecture and basic APIs.",

        // DevOps
        "roadmap.nodes.devops_foundations": "DevOps Foundations",
        "roadmap.nodes.devops_foundations_desc": "Linux basics, networking, and scripting.",
    },
};

languages.forEach((lang) => {
    nodesContent[lang] = { ...nodesContent["en"] }; // fallback to en
});
