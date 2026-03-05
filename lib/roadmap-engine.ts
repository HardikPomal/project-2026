import {
    ExperienceLevel,
    WeeklyTime,
    SkillNode,
    UserLearningState,
    AdaptiveLog,
    UserProfile,
    NodeProgress,
    UserGraphState,
    RoadmapPath,
    ContentFormat,
} from "@/types/roadmap";
import { CORE_BLUEPRINTS } from "@/data/roadmap/blueprints";

// ---------------------------------------------------------------------------
// Constants & Modifiers
// ---------------------------------------------------------------------------

const TIME_MULTIPLIERS: Record<WeeklyTime, number> = {
    "2-3": 0.5, // 2-3 hours stretches duration
    "5": 1.0, // Standard
    "10": 2.0, // Faster
    "20+": 4.0, // Bootcamp speed
};

// ---------------------------------------------------------------------------
// Graph Generator (Initialization)
// ---------------------------------------------------------------------------

export function initializeRoadmap(profile: UserProfile): UserGraphState {
    // 1. Fetch Blueprint
    const blueprint =
        CORE_BLUEPRINTS.find((b) => b.pathType === profile.selectedPath) || CORE_BLUEPRINTS[2]; // Default fullstack

    let filteredNodes: SkillNode[] = [];

    // Base Flattening
    blueprint.phases.forEach((p) => {
        filteredNodes.push(...p.nodes);
    });

    // 2. Experience Modifiers
    if (profile.experienceLevel === "never_coded") {
        // Timeline extended slightly
        filteredNodes = filteredNodes.filter((n) => n.difficulty <= 3); // Hide tier 4 initially
    } else if (profile.experienceLevel === "know_basics") {
        // Skip some level 1 nodes if they are pure basics
        filteredNodes = filteredNodes.filter((n) => n.difficulty > 1 || n.id.includes("git"));
    } else if (profile.experienceLevel === "can_build") {
        // Skip almost all phase 1
        filteredNodes = filteredNodes.filter((n) => n.phaseId > 1);
    } else if (profile.experienceLevel === "scalable_systems") {
        // Start phase 2 minimum, show all advanced
        filteredNodes = filteredNodes.filter((n) => n.phaseId > 1);
    }

    // Default style modifier applied in Node progress
    const initProgress: NodeProgress[] = filteredNodes.map((node) => {
        // Match up preferred format from user selection
        const isPreferredFormatAvailable = node.supportedFormats.includes(
            formatSelectorMap[profile.learningStyle]
        );
        const primaryFormat = isPreferredFormatAvailable
            ? formatSelectorMap[profile.learningStyle]
            : node.supportedFormats[0];

        // Ensure prerequisite dependencies are unlocked appropriately
        // (A naive 'available' vs 'locked' system for kickoff)
        const hasMissingPrereqs = node.prerequisites.some((p) =>
            filteredNodes.some((fn) => fn.id === p)
        );
        const initialStatus = hasMissingPrereqs ? "locked" : "available";

        return {
            nodeId: node.id,
            status: initialStatus,
            attempts: 0,
            primaryFormatUsed: primaryFormat,
        };
    });

    return {
        userId: profile.id,
        profile,
        currentState: "exploration",
        nodes: initProgress,
        videoWatchRate: 0,
        averageQuizScore: 0,
        consistencyScore: 0,
        xp: 0,
    };
}

const formatSelectorMap: Record<string, ContentFormat> = {
    watching: "video",
    reading: "article",
    hands_on: "project",
    challenges: "quiz",
};

// ---------------------------------------------------------------------------
// Decision Engine Engine (Evaluation loop)
// ---------------------------------------------------------------------------

// A mock function for when a user completes a node (e.g. they took a quiz)
export function evaluateUserNodeCompletion(
    userState: UserGraphState,
    completedNodeId: string,
    metrics: { quizScore: number; timeSpentHours: number; videoWatchRate?: number }
): { newState: UserGraphState; logs: AdaptiveLog[] } {
    const logs: AdaptiveLog[] = [];
    const newState = { ...userState };

    // Find the node
    const nodeIndex = newState.nodes.findIndex((n) => n.nodeId === completedNodeId);
    if (nodeIndex === -1) return { newState, logs };

    const nodeProg = newState.nodes[nodeIndex];
    nodeProg.quizScore = metrics.quizScore;
    nodeProg.completionTimeHours = metrics.timeSpentHours;
    nodeProg.attempts += 1;

    // Track rolling averages
    newState.averageQuizScore =
        (newState.averageQuizScore * Math.max(0, newState.xp - 1) + metrics.quizScore) /
        Math.max(1, newState.xp);
    if (metrics.videoWatchRate !== undefined) {
        newState.videoWatchRate = metrics.videoWatchRate;
    }

    // Engine Rule 1: Struggle / Fails Quiz
    if (metrics.quizScore < 60) {
        nodeProg.status = "in_progress"; // Do not advance
        newState.currentState = "struggle";
        logs.push({
            userId: newState.userId,
            timestamp: Date.now(),
            decisionType: "reinforcement_added",
            reasonTranslationKey: "roadmap.ui.struggle_reinforcement_added",
        });

        // Simulated: In reality, we would inject a reinforcement skill node into the graph here.
        return { newState, logs };
    }

    // Marked as passed
    nodeProg.status = "completed";
    newState.xp += 50; // Arbitrary XP

    // Engine Rule 2: Skips videos but passes
    if (
        metrics.videoWatchRate !== undefined &&
        metrics.videoWatchRate < 40 &&
        metrics.quizScore > 70
    ) {
        logs.push({
            userId: newState.userId,
            timestamp: Date.now(),
            decisionType: "format_shifted",
            reasonTranslationKey: "roadmap.ui.format_shifted_to_projects",
        });
        // Pivot future locked nodes to hands-on where possible
        newState.nodes.forEach((n) => {
            if (n.status === "locked" || n.status === "available") {
                n.primaryFormatUsed = "project";
            }
        });
    }

    // Engine Rule 3: Elite Progression
    // (If they score high, finish fast, unlock advanced paths)
    if (metrics.quizScore > 85 && newState.averageQuizScore > 80) {
        newState.currentState = "accelerated";
        logs.push({
            userId: newState.userId,
            timestamp: Date.now(),
            decisionType: "advanced_unlocked",
            reasonTranslationKey: "roadmap.ui.speed_bonus_activated",
        });
        // We could dynamically un-hide 'isAdvanced' nodes here
    } else if (newState.currentState === "struggle" && metrics.quizScore > 75) {
        // Recovery
        newState.currentState = "stable";
    }

    // Finally: Unlock immediate prerequisites
    unlockPrerequisites(newState);

    return { newState, logs };
}

function unlockPrerequisites(state: UserGraphState) {
    const completedIds = new Set(
        state.nodes.filter((n) => n.status === "completed").map((n) => n.nodeId)
    );

    // Check all locked nodes to see if their prereqs are now satisfied
    // Requires hitting the Blueprint to know the prerequisites since they aren't fully stored in Progress tracking.
    // For now we map nodes over from the core pool:
    const allCoreNodes = CORE_BLUEPRINTS.flatMap((b) => b.phases.flatMap((p) => p.nodes));

    state.nodes.forEach((nProg) => {
        if (nProg.status === "locked") {
            const coreNode = allCoreNodes.find((cn) => cn.id === nProg.nodeId);
            if (coreNode) {
                const isReady = coreNode.prerequisites.every((prereq) => completedIds.has(prereq));
                if (isReady) {
                    nProg.status = "available";
                }
            }
        }
    });
}
