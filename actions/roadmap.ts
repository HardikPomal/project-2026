"use server";

import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { UserGraphState, NodeProgress, UserProfile } from "@/types/roadmap";

/**
 * Saves or updates the entire UserGraphState into the database
 */
export async function saveRoadmapState(state: UserGraphState) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return { error: "Not logged in" };
        }

        const userId = session.user.id;

        // 1. Update or Create the `UserRoadmap` entry
        const roadmap = await prisma.userRoadmap.upsert({
            where: { userId },
            update: {
                selectedPath: state.profile.selectedPath,
                experienceLevel: state.profile.experienceLevel,
                learningStyle: state.profile.learningStyle,
                timeCommitment: state.profile.weeklyHours,
                currentState: state.currentState,
                videoWatchRate: state.videoWatchRate,
                averageQuizScore: state.averageQuizScore,
                consistencyScore: state.consistencyScore,
                xp: state.xp,
            },
            create: {
                userId,
                selectedPath: state.profile.selectedPath,
                experienceLevel: state.profile.experienceLevel,
                learningStyle: state.profile.learningStyle,
                timeCommitment: state.profile.weeklyHours,
                currentState: state.currentState,
                videoWatchRate: state.videoWatchRate,
                averageQuizScore: state.averageQuizScore,
                consistencyScore: state.consistencyScore,
                xp: state.xp,
            },
        });

        // 2. Upsert the nodes
        // Use a transaction to ensure all nodes are saved atomically
        await prisma.$transaction(
            state.nodes.map((node) =>
                prisma.roadmapNodeProgress.upsert({
                    where: {
                        roadmapId_nodeId: {
                            roadmapId: roadmap.id,
                            nodeId: node.nodeId,
                        },
                    },
                    update: {
                        status: node.status,
                        attempts: node.attempts,
                        primaryFormatUsed: node.primaryFormatUsed,
                        quizScore: node.quizScore,
                        completionTimeHours: node.completionTimeHours,
                    },
                    create: {
                        roadmapId: roadmap.id,
                        nodeId: node.nodeId,
                        status: node.status,
                        attempts: node.attempts,
                        primaryFormatUsed: node.primaryFormatUsed,
                        quizScore: node.quizScore,
                        completionTimeHours: node.completionTimeHours,
                    },
                })
            )
        );

        return { success: true };
    } catch (error: any) {
        console.error("Error saving roadmap state:", error);
        return { error: error?.message || "Internal server error" };
    }
}

/**
 * Fetches the user's current UserGraphState from the database
 */
export async function getRoadmapState(): Promise<{ data?: UserGraphState; error?: string }> {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return { error: "Not logged in" };
        }

        const userId = session.user.id;

        const roadmap = await prisma.userRoadmap.findUnique({
            where: { userId },
            include: { nodes: true },
        });

        if (!roadmap) {
            return { error: "No roadmap found" };
        }

        const profile: UserProfile = {
            id: userId,
            selectedPath: roadmap.selectedPath as any,
            experienceLevel: roadmap.experienceLevel as any,
            learningStyle: roadmap.learningStyle as any,
            weeklyHours: roadmap.timeCommitment as any,
        };

        const nodes: NodeProgress[] = roadmap.nodes.map((n: any) => ({
            nodeId: n.nodeId,
            status: n.status as any,
            attempts: n.attempts,
            primaryFormatUsed: n.primaryFormatUsed as any,
            quizScore: n.quizScore ?? undefined,
            completionTimeHours: n.completionTimeHours ?? undefined,
        }));

        const state: UserGraphState = {
            userId,
            profile,
            currentState: roadmap.currentState as any,
            nodes,
            videoWatchRate: roadmap.videoWatchRate,
            averageQuizScore: roadmap.averageQuizScore,
            consistencyScore: roadmap.consistencyScore,
            xp: roadmap.xp,
        };

        return { data: state };
    } catch (error: any) {
        console.error("Error fetching roadmap state:", error);
        return { error: error?.message || "Internal server error" };
    }
}
