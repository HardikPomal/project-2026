// ---------------------------------------------------------------------------
// 1. Core Profile Variables
// ---------------------------------------------------------------------------

export type RoadmapPath = "ai" | "frontend" | "fullstack" | "app" | "backend" | "devops";

export type ExperienceLevel = "never_coded" | "know_basics" | "can_build" | "scalable_systems";

export type WeeklyTime = "2-3" | "5" | "10" | "20+";

export type LearningStyle = "watching" | "reading" | "hands_on" | "challenges";

export interface UserProfile {
    id: string; // Used when mapped to DB, or "local"
    selectedPath: RoadmapPath;
    experienceLevel: ExperienceLevel;
    weeklyHours: WeeklyTime;
    learningStyle: LearningStyle;
}

// ---------------------------------------------------------------------------
// 2. Blueprint & Node Types
// ---------------------------------------------------------------------------

export type DifficultyTier = 1 | 2 | 3 | 4;

export type ContentFormat = "video" | "article" | "project" | "quiz" | "reinforcement";

export interface SkillNode {
    id: string; // Unique identifier for the node (e.g., "html_basics")
    phaseId: number; // 1, 2, 3, 4, 5 (capstone)
    translationKey: string; // The i18n key for title & description: e.g. "roadmap.nodes.html_basics"
    difficulty: DifficultyTier;
    baseHours: number; // Estimated hours to complete at standard pace
    prerequisites: string[]; // Node IDs that must be completed first
    isAdvanced?: boolean; // If true, requires "Accelerated" or "Elite" state to unlock
    isReinforcement?: boolean; // Dynamically added if user struggles
    supportedFormats: ContentFormat[]; // What formats are available for this node
}

export interface PhaseBlueprint {
    phaseId: number;
    translationKey: string; // e.g., "roadmap.blueprints.phase1"
    nodes: SkillNode[];
}

export interface PathBlueprint {
    pathType: RoadmapPath;
    translationKey: string; // e.g., "roadmap.blueprints.ai_engineer_title"
    phases: PhaseBlueprint[];
}

// ---------------------------------------------------------------------------
// 3. User Progress & Engine State
// ---------------------------------------------------------------------------

export type UserLearningState = "exploration" | "struggle" | "stable" | "accelerated" | "elite";

export interface NodeProgress {
    nodeId: string;
    status: "locked" | "available" | "in_progress" | "completed";
    quizScore?: number; // 0-100
    completionTimeHours?: number; // Actual time taken
    attempts: number; // For quizzes
    primaryFormatUsed?: ContentFormat;
}

export interface UserGraphState {
    userId: string;
    profile: UserProfile;
    currentState: UserLearningState;
    nodes: NodeProgress[]; // The flattened list of nodes currently mapped to the user
    // Engine signals
    videoWatchRate: number; // 0-100
    averageQuizScore: number; // 0-100
    consistencyScore: number; // 0-100
    xp: number; // Gamification points
}

export interface AdaptiveLog {
    userId: string;
    timestamp: number;
    decisionType:
        | "reinforcement_added"
        | "advanced_unlocked"
        | "format_shifted"
        | "timeline_adjusted";
    reasonTranslationKey: string; // e.g. "roadmap.ui.speed_bonus_activated"
}
