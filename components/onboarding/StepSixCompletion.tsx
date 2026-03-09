"use client";

import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import { ResponseAnalysis } from "@/components/onboarding/ResponseAnalysis";
import { Roadmap } from "@/components/onboarding/Roadmap";
import { initializeRoadmap } from "@/lib/roadmap-engine";
import {
    UserGraphState,
    UserProfile,
    RoadmapPath,
    ExperienceLevel,
    WeeklyTime,
    LearningStyle,
} from "@/types/roadmap";
import { completeOnboarding } from "@/actions/auth";

const ROADMAP_STORAGE_KEY = "antigravity_roadmap_v1";

// Map onboarding raw values to typed profile values
const EXP_MAP: Record<string, ExperienceLevel> = {
    none: "never_coded",
    basics: "know_basics",
    build: "can_build",
    scale: "scalable_systems",
};

const TIME_MAP: Record<string, WeeklyTime> = {
    "2-3": "2-3",
    "5": "5",
    "10": "10",
    "20+": "20+",
};

const STYLE_MAP: Record<string, LearningStyle> = {
    video: "watching",
    handsOn: "hands_on",
    reading: "reading",
    challenges: "challenges",
};

interface StepSixCompletionProps {
    identity: string | null;
    experience: string | null;
    time: string | null;
    style: string[];
}

export function StepSixCompletion({ identity, experience, time, style }: StepSixCompletionProps) {
    const [phase, setPhase] = useState<"analyzing" | "roadmap">("analyzing");
    const graphState = useRef<UserGraphState | null>(null);

    // Build and persist graph on mount
    useEffect(() => {
        const profile: UserProfile = {
            id: "local",
            selectedPath: (identity as RoadmapPath) || "fullstack",
            experienceLevel: EXP_MAP[experience ?? ""] || "never_coded",
            weeklyHours: TIME_MAP[time ?? ""] || "5",
            learningStyle: STYLE_MAP[style[0] ?? ""] || "watching",
        };

        const graph = initializeRoadmap(profile);
        graphState.current = graph;

        try {
            localStorage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify(graph));
        } catch {
            // localStorage may be unavailable in some environments
        }
    }, [identity, experience, time, style]);

    const handleAnalysisComplete = () => {
        setPhase("roadmap");
    };

    const handleStartJourney = async () => {
        try {
            await completeOnboarding();
        } catch (error) {
            console.error("Failed to complete onboarding:", error);
        } finally {
            // Hard navigation forces Next.js to re-read the session from the
            // server, so the middleware sees the updated onboardingComplete flag.
            window.location.href = "/dashboard";
        }
    };

    return (
        <div className="w-full min-h-screen">
            <AnimatePresence mode="wait">
                {phase === "analyzing" ? (
                    <motion.div
                        key="analyzing"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                    >
                        <ResponseAnalysis onComplete={handleAnalysisComplete} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="roadmap"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                        {graphState.current && (
                            <Roadmap graphState={graphState.current} onStart={handleStartJourney} />
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
