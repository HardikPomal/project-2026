import { PathBlueprint, SkillNode, ContentFormat, DifficultyTier } from "@/types/roadmap";

// ---------------------------------------------------------------------------
// Base Nodes (AI Engineer)
// ---------------------------------------------------------------------------

const aiNodesPhase1: SkillNode[] = [
    {
        id: "ai_python_basics",
        phaseId: 1,
        translationKey: "roadmap.nodes.ai_python_basics",
        difficulty: 1,
        baseHours: 10,
        prerequisites: [],
        supportedFormats: ["video", "project", "quiz"],
    },
    {
        id: "ai_git_cli",
        phaseId: 1,
        translationKey: "roadmap.nodes.ai_git_cli",
        difficulty: 1,
        baseHours: 5,
        prerequisites: [],
        supportedFormats: ["video", "article", "project"],
    },
    {
        id: "ai_math_ml",
        phaseId: 1,
        translationKey: "roadmap.nodes.ai_math_ml",
        difficulty: 2,
        baseHours: 15,
        prerequisites: ["ai_python_basics"],
        supportedFormats: ["article", "quiz", "video"],
    },
    {
        id: "ai_stats",
        phaseId: 1,
        translationKey: "roadmap.nodes.ai_stats",
        difficulty: 2,
        baseHours: 15,
        prerequisites: ["ai_math_ml"],
        supportedFormats: ["article", "quiz"],
    },
];

const aiNodesPhase2: SkillNode[] = [
    {
        id: "ai_numpy_pandas",
        phaseId: 2,
        translationKey: "roadmap.nodes.ai_numpy_pandas",
        difficulty: 2,
        baseHours: 15,
        prerequisites: ["ai_python_basics", "ai_math_ml"],
        supportedFormats: ["project", "video", "quiz"],
    },
    {
        id: "ai_preprocessing",
        phaseId: 2,
        translationKey: "roadmap.nodes.ai_preprocessing",
        difficulty: 2,
        baseHours: 10,
        prerequisites: ["ai_numpy_pandas"],
        supportedFormats: ["project", "article"],
    },
    {
        id: "ai_supervised",
        phaseId: 2,
        translationKey: "roadmap.nodes.ai_supervised",
        difficulty: 3,
        baseHours: 20,
        prerequisites: ["ai_preprocessing", "ai_stats"],
        supportedFormats: ["video", "project", "quiz"],
    },
];

const aiNodesPhase3: SkillNode[] = [
    {
        id: "ai_neural_networks",
        phaseId: 3,
        translationKey: "roadmap.nodes.ai_neural_networks",
        difficulty: 3,
        baseHours: 20,
        prerequisites: ["ai_supervised", "ai_math_ml"],
        supportedFormats: ["video", "article", "quiz"],
    },
    {
        id: "ai_pytorch_tf",
        phaseId: 3,
        translationKey: "roadmap.nodes.ai_pytorch_tf",
        difficulty: 3,
        baseHours: 25,
        prerequisites: ["ai_neural_networks"],
        supportedFormats: ["project", "video"],
    },
    {
        id: "ai_cnn_rnn",
        phaseId: 3,
        translationKey: "roadmap.nodes.ai_cnn_rnn",
        difficulty: 4,
        baseHours: 25,
        prerequisites: ["ai_pytorch_tf"],
        isAdvanced: true, // Requires unlocked speed or baseline
        supportedFormats: ["project", "article", "quiz"],
    },
];

const aiNodesPhase4: SkillNode[] = [
    {
        id: "ai_apis",
        phaseId: 4,
        translationKey: "roadmap.nodes.ai_apis",
        difficulty: 3,
        baseHours: 10,
        prerequisites: ["ai_python_basics"],
        supportedFormats: ["project", "video"],
    },
    {
        id: "ai_mlops",
        phaseId: 4,
        translationKey: "roadmap.nodes.ai_mlops",
        difficulty: 4,
        baseHours: 20,
        prerequisites: ["ai_apis", "ai_pytorch_tf"],
        supportedFormats: ["video", "article"],
    },
];

// ---------------------------------------------------------------------------
// Base Nodes (Frontend Creator)
// ---------------------------------------------------------------------------

const frontendNodesPhase1: SkillNode[] = [
    {
        id: "fe_html",
        phaseId: 1,
        translationKey: "roadmap.nodes.fe_html",
        difficulty: 1,
        baseHours: 5,
        prerequisites: [],
        supportedFormats: ["video", "project", "quiz"],
    },
    {
        id: "fe_css",
        phaseId: 1,
        translationKey: "roadmap.nodes.fe_css",
        difficulty: 1,
        baseHours: 15,
        prerequisites: ["fe_html"],
        supportedFormats: ["project", "video", "quiz"],
    },
    {
        id: "fe_responsive",
        phaseId: 1,
        translationKey: "roadmap.nodes.fe_responsive",
        difficulty: 2,
        baseHours: 10,
        prerequisites: ["fe_css"],
        supportedFormats: ["project", "article"],
    },
    {
        id: "fe_git",
        phaseId: 1,
        translationKey: "roadmap.nodes.fe_git",
        difficulty: 1,
        baseHours: 5,
        prerequisites: [],
        supportedFormats: ["video", "article"],
    },
];

const frontendNodesPhase2: SkillNode[] = [
    {
        id: "fe_dom",
        phaseId: 2,
        translationKey: "roadmap.nodes.fe_dom",
        difficulty: 2,
        baseHours: 15,
        prerequisites: ["fe_html", "fe_css"],
        supportedFormats: ["project", "video", "quiz"],
    },
    {
        id: "fe_es6",
        phaseId: 2,
        translationKey: "roadmap.nodes.fe_es6",
        difficulty: 2,
        baseHours: 10,
        prerequisites: ["fe_dom"],
        supportedFormats: ["article", "quiz", "video"],
    },
    {
        id: "fe_async",
        phaseId: 2,
        translationKey: "roadmap.nodes.fe_async",
        difficulty: 3,
        baseHours: 15,
        prerequisites: ["fe_es6"],
        supportedFormats: ["video", "project"],
    },
];

const frontendNodesPhase3: SkillNode[] = [
    {
        id: "fe_react",
        phaseId: 3,
        translationKey: "roadmap.nodes.fe_react",
        difficulty: 3,
        baseHours: 25,
        prerequisites: ["fe_async"],
        supportedFormats: ["project", "video", "quiz"],
    },
    {
        id: "fe_state",
        phaseId: 3,
        translationKey: "roadmap.nodes.fe_state",
        difficulty: 3,
        baseHours: 15,
        prerequisites: ["fe_react"],
        supportedFormats: ["project", "video"],
    },
];

const frontendNodesPhase4: SkillNode[] = [
    {
        id: "fe_perf_a11y",
        phaseId: 4,
        translationKey: "roadmap.nodes.fe_perf_a11y",
        difficulty: 4,
        baseHours: 15,
        prerequisites: ["fe_react"],
        supportedFormats: ["article", "video"],
    },
    {
        id: "fe_architecture",
        phaseId: 4,
        translationKey: "roadmap.nodes.fe_architecture",
        difficulty: 4,
        baseHours: 20,
        isAdvanced: true,
        prerequisites: ["fe_state", "fe_perf_a11y"],
        supportedFormats: ["article", "project"],
    },
];

// ---------------------------------------------------------------------------
// Base Nodes (Full Stack)
// ---------------------------------------------------------------------------
const fullstackNodesPhase1: SkillNode[] = [
    {
        id: "fs_web_foundations",
        phaseId: 1,
        translationKey: "roadmap.nodes.fs_web_foundations",
        difficulty: 1,
        baseHours: 20,
        prerequisites: [],
        supportedFormats: ["video", "project"],
    },
    {
        id: "fs_git",
        phaseId: 1,
        translationKey: "roadmap.nodes.fs_git",
        difficulty: 1,
        baseHours: 5,
        prerequisites: [],
        supportedFormats: ["video", "article"],
    },
];

const fullstackNodesPhase2: SkillNode[] = [
    {
        id: "fs_node",
        phaseId: 2,
        translationKey: "roadmap.nodes.fs_node",
        difficulty: 2,
        baseHours: 20,
        prerequisites: ["fs_web_foundations"],
        supportedFormats: ["video", "project"],
    },
    {
        id: "fs_apis",
        phaseId: 2,
        translationKey: "roadmap.nodes.fs_apis",
        difficulty: 3,
        baseHours: 15,
        prerequisites: ["fs_node"],
        supportedFormats: ["project", "quiz"],
    },
    {
        id: "fs_auth",
        phaseId: 2,
        translationKey: "roadmap.nodes.fs_auth",
        difficulty: 3,
        baseHours: 15,
        prerequisites: ["fs_apis"],
        supportedFormats: ["video", "article"],
    },
];

const fullstackNodesPhase3: SkillNode[] = [
    {
        id: "fs_sql",
        phaseId: 3,
        translationKey: "roadmap.nodes.fs_sql",
        difficulty: 2,
        baseHours: 15,
        prerequisites: ["fs_node"],
        supportedFormats: ["article", "quiz", "project"],
    },
    {
        id: "fs_schema",
        phaseId: 3,
        translationKey: "roadmap.nodes.fs_schema",
        difficulty: 3,
        baseHours: 10,
        prerequisites: ["fs_sql"],
        supportedFormats: ["article", "project"],
    },
    {
        id: "fs_orm",
        phaseId: 3,
        translationKey: "roadmap.nodes.fs_orm",
        difficulty: 3,
        baseHours: 10,
        prerequisites: ["fs_schema"],
        supportedFormats: ["video", "project"],
    },
];

const fullstackNodesPhase4: SkillNode[] = [
    {
        id: "fs_caching",
        phaseId: 4,
        translationKey: "roadmap.nodes.fs_caching",
        difficulty: 4,
        baseHours: 15,
        prerequisites: ["fs_auth", "fs_orm"],
        supportedFormats: ["article", "video"],
        isAdvanced: true,
    },
    {
        id: "fs_scaling",
        phaseId: 4,
        translationKey: "roadmap.nodes.fs_scaling",
        difficulty: 4,
        baseHours: 20,
        prerequisites: ["fs_caching"],
        supportedFormats: ["article", "project"],
        isAdvanced: true,
    },
    {
        id: "fs_deployment",
        phaseId: 4,
        translationKey: "roadmap.nodes.fs_deployment",
        difficulty: 3,
        baseHours: 15,
        prerequisites: ["fs_apis"],
        supportedFormats: ["video", "project"],
    },
];

// Placeholder arrays for the remaining 3 tracts (App, Game, Startup). Following same pattern.
const appNodes: SkillNode[] = [
    {
        id: "app_foundations",
        phaseId: 1,
        translationKey: "roadmap.nodes.app_foundations",
        difficulty: 1 as DifficultyTier,
        baseHours: 20,
        prerequisites: [],
        supportedFormats: ["video", "project"],
    },
];
const backendNodes: SkillNode[] = [
    {
        id: "backend_foundations",
        phaseId: 1,
        translationKey: "roadmap.nodes.backend_foundations",
        difficulty: 1 as DifficultyTier,
        baseHours: 20,
        prerequisites: [],
        supportedFormats: ["video", "project"],
    },
];
const devopsNodes: SkillNode[] = [
    {
        id: "devops_foundations",
        phaseId: 1,
        translationKey: "roadmap.nodes.devops_foundations",
        difficulty: 1 as DifficultyTier,
        baseHours: 20,
        prerequisites: [],
        supportedFormats: ["video", "project"],
    },
];

// ---------------------------------------------------------------------------
// Blueprints Export
// ---------------------------------------------------------------------------

export const CORE_BLUEPRINTS: PathBlueprint[] = [
    {
        pathType: "ai",
        translationKey: "roadmap.blueprints.ai",
        phases: [
            {
                phaseId: 1,
                translationKey: "roadmap.blueprints.phase1_foundations",
                nodes: aiNodesPhase1,
            },
            {
                phaseId: 2,
                translationKey: "roadmap.blueprints.phase2_core_ml",
                nodes: aiNodesPhase2,
            },
            {
                phaseId: 3,
                translationKey: "roadmap.blueprints.phase3_deep_learning",
                nodes: aiNodesPhase3,
            },
            {
                phaseId: 4,
                translationKey: "roadmap.blueprints.phase4_real_systems",
                nodes: aiNodesPhase4,
            },
        ],
    },
    {
        pathType: "frontend",
        translationKey: "roadmap.blueprints.frontend",
        phases: [
            {
                phaseId: 1,
                translationKey: "roadmap.blueprints.phase1_foundations",
                nodes: frontendNodesPhase1,
            },
            {
                phaseId: 2,
                translationKey: "roadmap.blueprints.phase2_javascript",
                nodes: frontendNodesPhase2,
            },
            {
                phaseId: 3,
                translationKey: "roadmap.blueprints.phase3_framework",
                nodes: frontendNodesPhase3,
            },
            {
                phaseId: 4,
                translationKey: "roadmap.blueprints.phase4_professional_ui",
                nodes: frontendNodesPhase4,
            },
        ],
    },
    {
        pathType: "fullstack",
        translationKey: "roadmap.blueprints.fullstack",
        phases: [
            {
                phaseId: 1,
                translationKey: "roadmap.blueprints.phase1_web_foundations",
                nodes: fullstackNodesPhase1,
            },
            {
                phaseId: 2,
                translationKey: "roadmap.blueprints.phase2_backend",
                nodes: fullstackNodesPhase2,
            },
            {
                phaseId: 3,
                translationKey: "roadmap.blueprints.phase3_database",
                nodes: fullstackNodesPhase3,
            },
            {
                phaseId: 4,
                translationKey: "roadmap.blueprints.phase4_system_design",
                nodes: fullstackNodesPhase4,
            },
        ],
    },
    {
        pathType: "app",
        translationKey: "roadmap.blueprints.app",
        phases: [
            {
                phaseId: 1,
                translationKey: "roadmap.blueprints.phase1_mobile_basics",
                nodes: appNodes,
            },
        ],
    },
    {
        pathType: "backend",
        translationKey: "roadmap.blueprints.backend",
        phases: [
            {
                phaseId: 1,
                translationKey: "roadmap.blueprints.phase1_backend_basics",
                nodes: backendNodes,
            },
        ],
    },
    {
        pathType: "devops",
        translationKey: "roadmap.blueprints.devops",
        phases: [
            {
                phaseId: 1,
                translationKey: "roadmap.blueprints.phase1_devops_basics",
                nodes: devopsNodes,
            },
        ],
    },
];
