"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import Button from "@/components/ui/Button";
import { SkillNode, NodeProgress } from "@/types/roadmap";

interface SkillNodeModalProps {
    isOpen: boolean;
    onClose: () => void;
    nodeData: SkillNode;
    progress: NodeProgress;
    onComplete: (metrics: {
        quizScore: number;
        timeSpentHours: number;
        videoWatchRate: number;
    }) => void;
}

export function SkillNodeModal({
    isOpen,
    onClose,
    nodeData,
    progress,
    onComplete,
}: SkillNodeModalProps) {
    if (!isOpen) return null;

    // Simulate taking a quiz
    const handleComplete = () => {
        // Randomize score to demonstrate adaptive engine capabilities
        // 70% chance to pass (score 75-100), 30% chance to fail (score 30-55) for demo purposes
        const isFail = Math.random() > 0.7;
        const score = isFail
            ? Math.floor(Math.random() * 25) + 30
            : Math.floor(Math.random() * 25) + 75;

        // Video watch rate simulation
        const watchRate =
            progress.primaryFormatUsed === "video" ? Math.floor(Math.random() * 50) + 50 : 0;

        onComplete({
            quizScore: score,
            timeSpentHours: nodeData.baseHours,
            videoWatchRate: watchRate,
        });
        onClose();
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-base-950/40 dark:bg-dark-base-950/60 backdrop-blur-sm"
                />

                {/* Modal Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-2xl bg-white dark:bg-dark-base-100 rounded-3xl shadow-2xl border border-base-200 dark:border-dark-base-200 overflow-hidden"
                >
                    {/* Header */}
                    <div className="p-6 md:p-8 border-b border-base-100 dark:border-dark-base-100 bg-base-50 dark:bg-dark-base-50 flex items-start justify-between">
                        <div className="space-y-4 pr-8">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-xl">
                                    <Icon
                                        icon={
                                            progress.primaryFormatUsed === "video"
                                                ? "solar:clapperboard-play-bold"
                                                : "solar:document-bold"
                                        }
                                        className="size-6"
                                    />
                                </div>
                                <div>
                                    <div className="text-sm font-semibold text-primary-500 uppercase tracking-widest">
                                        Phase {nodeData.phaseId} â€¢ Tier {nodeData.difficulty}
                                    </div>
                                    <h2 className="text-2xl font-bold text-base-950 dark:text-dark-base-950 capitalize mt-1 leading-tight">
                                        {nodeData.id.replace(/_/g, " ")} // Usually
                                        t(nodeData.translationKey)
                                    </h2>
                                </div>
                            </div>

                            <p className="text-base-500 dark:text-dark-base-500 line-clamp-2">
                                Complete this module to master {nodeData.id.replace(/_/g, " ")}. You
                                will need to pass the final checkpoint quiz to unlock the next
                                branches in your skill tree.
                            </p>
                        </div>

                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 p-2 rounded-full hover:bg-base-200 dark:hover:bg-dark-base-200 transition-colors text-base-500"
                        >
                            <Icon icon="lucide:x" className="size-5" />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-6 md:p-8 space-y-8">
                        <div className="bg-base-100 dark:bg-dark-base-200 p-6 rounded-2xl flex items-center justify-center border border-dashed border-base-300 dark:border-dark-base-300 min-h-[160px]">
                            <div className="text-center text-base-500 dark:text-dark-base-500 flex flex-col items-center">
                                <Icon
                                    icon="solar:lock-keyhole-minimalistic-line-duotone"
                                    className="size-8 mb-2 opacity-50"
                                />
                                <span className="text-sm">
                                    Interactive Lesson Content Locked in Demo
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col p-4 rounded-xl bg-base-50 dark:bg-dark-base-50 border border-base-100 dark:border-dark-base-100">
                                <span className="text-xs font-semibold uppercase text-base-400 dark:text-dark-base-400 mb-1 flex items-center gap-1.5">
                                    <Icon icon="solar:history-line-duotone" /> Estimated Time
                                </span>
                                <span className="text-lg font-bold">
                                    {nodeData.baseHours} Hours
                                </span>
                            </div>
                            <div className="flex flex-col p-4 rounded-xl bg-base-50 dark:bg-dark-base-50 border border-base-100 dark:border-dark-base-100">
                                <span className="text-xs font-semibold uppercase text-base-400 dark:text-dark-base-400 mb-1 flex items-center gap-1.5">
                                    <Icon icon="solar:diploma-verified-line-duotone" /> Evaluation
                                    Protocol
                                </span>
                                <span className="text-lg font-bold">
                                    {progress.primaryFormatUsed === "project"
                                        ? "Portfolio Item"
                                        : "Adaptive Quiz"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 md:p-8 bg-base-50 dark:bg-dark-base-50 border-t border-base-100 dark:border-dark-base-100 flex flex-col sm:flex-row justify-end items-center gap-4">
                        <Button variant="outline" className="w-full sm:w-auto" onClick={onClose}>
                            Save & Exit
                        </Button>
                        <Button className="w-full sm:w-auto" onClick={handleComplete}>
                            Mark Complete (Simulate)
                            <Icon icon="solar:check-circle-bold" className="ml-2 size-5" />
                        </Button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
