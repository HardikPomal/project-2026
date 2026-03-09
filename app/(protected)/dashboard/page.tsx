"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { UserGraphState, SkillNode } from "@/types/roadmap";
import { CORE_BLUEPRINTS } from "@/data/roadmap/blueprints";
import { evaluateUserNodeCompletion } from "@/lib/roadmap-engine";
import { SkillNodeModal } from "@/components/roadmap/SkillNodeModal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import Link from "next/link";

const ROADMAP_STORAGE_KEY = "antigravity_roadmap_v1";

const RANK_LABELS = [
    { min: 0, label: "Code Initiate", icon: "solar:seedling-bold-duotone", color: "text-base-500" },
    {
        min: 100,
        label: "Byte Crafter",
        icon: "solar:hammer-bold-duotone",
        color: "text-primary-500",
    },
    { min: 300, label: "Script Adept", icon: "solar:fire-bold-duotone", color: "text-orange-500" },
    { min: 600, label: "Stack Builder", icon: "solar:layers-bold-duotone", color: "text-blue-500" },
    {
        min: 1000,
        label: "System Architect",
        icon: "solar:crown-bold-duotone",
        color: "text-yellow-500",
    },
];

function getRank(xp: number) {
    return [...RANK_LABELS].reverse().find((r) => xp >= r.min) || RANK_LABELS[0];
}

const STATUS_STYLES: Record<
    string,
    { bg: string; border: string; icon: string; iconColor: string }
> = {
    completed: {
        bg: "bg-primary-100 dark:bg-dark-primary-100",
        border: "border-primary-400 dark:border-dark-primary-400",
        icon: "solar:check-circle-bold",
        iconColor: "text-primary-500",
    },
    available: {
        bg: "bg-base-50 dark:bg-dark-base-50",
        border: "border-primary-300 dark:border-dark-primary-300",
        icon: "solar:play-circle-bold",
        iconColor: "text-primary-400",
    },
    in_progress: {
        bg: "bg-yellow-50 dark:bg-yellow-900/20",
        border: "border-yellow-400",
        icon: "solar:spinner-bold",
        iconColor: "text-yellow-500",
    },
    locked: {
        bg: "bg-base-100 dark:bg-dark-base-100",
        border: "border-transparent",
        icon: "solar:lock-bold-duotone",
        iconColor: "text-base-300 dark:text-dark-base-300",
    },
};

import { getRoadmapState, saveRoadmapState } from "@/actions/roadmap";

export default function DashboardPage() {
    const { t } = useLanguage();
    const [graphState, setGraphState] = useState<UserGraphState | null>(null);
    const [allNodes, setAllNodes] = useState<SkillNode[]>([]);
    const [selectedNode, setSelectedNode] = useState<{ node: SkillNode; index: number } | null>(
        null
    );
    const [toasts, setToasts] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchState() {
            try {
                const { data, error } = await getRoadmapState();
                if (data) {
                    setGraphState(data);

                    // Get full node data from blueprints
                    const blueprint =
                        CORE_BLUEPRINTS.find((b) => b.pathType === data.profile.selectedPath) ||
                        CORE_BLUEPRINTS[2];
                    const flat = blueprint.phases.flatMap((p) => p.nodes);
                    setAllNodes(flat);
                } else if (error === "No roadmap found") {
                    // Try to migrate from localStorage if they have it
                    const raw = localStorage.getItem(ROADMAP_STORAGE_KEY);
                    if (raw) {
                        const localState: UserGraphState = JSON.parse(raw);
                        setGraphState(localState);
                        saveRoadmapState(localState); // Sync it up
                        const blueprint =
                            CORE_BLUEPRINTS.find(
                                (b) => b.pathType === localState.profile.selectedPath
                            ) || CORE_BLUEPRINTS[2];
                        const flat = blueprint.phases.flatMap((p) => p.nodes);
                        setAllNodes(flat);
                    }
                }
            } catch (err) {
                console.error("Failed to load roadmap:", err);
            } finally {
                setIsLoading(false);
            }
        }
        fetchState();
    }, []);

    const addToast = (msg: string) => {
        setToasts((prev) => [...prev, msg]);
        setTimeout(() => setToasts((prev) => prev.slice(1)), 4000);
    };

    const handleNodeComplete = (metrics: {
        quizScore: number;
        timeSpentHours: number;
        videoWatchRate: number;
    }) => {
        if (!graphState || !selectedNode) return;

        const { newState, logs } = evaluateUserNodeCompletion(
            graphState,
            selectedNode.node.id,
            metrics
        );

        // Persist updated state
        try {
            localStorage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify(newState));
        } catch {}

        setGraphState(newState);
        setSelectedNode(null);

        // Show adaptive log toasts
        logs.forEach((log) => {
            const msg =
                log.decisionType === "reinforcement_added"
                    ? "🔄 Reinforcement module added to your path"
                    : log.decisionType === "advanced_unlocked"
                      ? "⚡ Speed Bonus Activated! Advanced nodes unlocked."
                      : log.decisionType === "format_shifted"
                        ? "🎯 Learning style shifted to hands-on projects"
                        : "📊 Path adjusted";
            addToast(msg);
        });

        if (metrics.quizScore >= 60) {
            addToast(`+50 XP earned! (Score: ${metrics.quizScore}%)`);
        } else {
            addToast(`Quiz score: ${metrics.quizScore}% — keep practicing!`);
        }
    };

    const rank = getRank(graphState?.xp ?? 0);
    const completedCount = graphState?.nodes.filter((n) => n.status === "completed").length ?? 0;
    const totalCount = graphState?.nodes.length ?? 0;
    const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    const blueprint = graphState
        ? CORE_BLUEPRINTS.find((b) => b.pathType === graphState.profile.selectedPath) ||
          CORE_BLUEPRINTS[2]
        : null;

    if (!graphState || !blueprint) {
        return (
            <div className="container flex flex-col items-center justify-center min-h-screen gap-6">
                <Icon icon="solar:chart-2-bold-duotone" className="size-16 text-base-300" />
                <div className="text-center space-y-2">
                    <h3 className="text-base-900 dark:text-dark-base-900">No roadmap found</h3>
                    <p className="text-base-500 dark:text-dark-base-500">
                        Complete the onboarding to generate your personalised path.
                    </p>
                </div>
                <Link
                    href="/onboarding"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors"
                >
                    <Icon icon="solar:arrow-right-linear" />
                    Start Onboarding
                </Link>
            </div>
        );
    }

    const selectedModal = selectedNode
        ? graphState.nodes.find((n) => n.nodeId === selectedNode.node.id)
        : null;

    return (
        <div className="min-h-screen bg-base-50 dark:bg-dark-base-50">
            {/* Toast Notifications */}
            <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
                <AnimatePresence>
                    {toasts.map((msg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 60 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 60 }}
                            className="px-4 py-3 rounded-xl bg-base-950 dark:bg-dark-base-950 text-white text-sm shadow-lg max-w-xs"
                        >
                            {msg}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="container py-8 space-y-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                    <div className="space-y-1">
                        <p className="text-sm font-semibold text-primary-600 dark:text-dark-primary-600 uppercase tracking-widest">
                            Active Pathway
                        </p>
                        <h2 className="text-base-950 dark:text-dark-base-950">
                            {t(blueprint.translationKey)}
                        </h2>
                        <p className="text-base-500 dark:text-dark-base-500">
                            Your personalized skill tree — click any available node to begin.
                        </p>
                    </div>

                    {/* Rank Badge */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-3 p-4 rounded-2xl bg-base-100 dark:bg-dark-base-100 border border-base-200 dark:border-dark-base-200"
                    >
                        <Icon icon={rank.icon} className={`size-8 ${rank.color}`} />
                        <div>
                            <p className="text-xs text-base-400 dark:text-dark-base-400 font-medium">
                                Current Rank
                            </p>
                            <p className="font-bold text-base-900 dark:text-dark-base-900">
                                {rank.label}
                            </p>
                        </div>
                        <div className="pl-3 border-l border-base-200 dark:border-dark-base-200">
                            <p className="text-xs text-base-400 dark:text-dark-base-400 font-medium">
                                Total XP
                            </p>
                            <p className="font-bold text-primary-600 dark:text-dark-primary-600">
                                {graphState.xp.toLocaleString()} XP
                            </p>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Progress Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="space-y-2"
                >
                    <div className="flex justify-between text-sm">
                        <span className="text-base-500 dark:text-dark-base-500 font-medium">
                            Overall Progress
                        </span>
                        <span className="font-semibold text-base-700 dark:text-dark-base-700">
                            {completedCount} / {totalCount} modules ({progressPct}%)
                        </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-base-200 dark:bg-dark-base-200 overflow-hidden">
                        <motion.div
                            className="h-full bg-linear-to-r from-primary-400 to-primary-600 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPct}%` }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                        />
                    </div>
                </motion.div>

                {/* Skill Tree by Phase */}
                <div className="space-y-8">
                    {blueprint.phases.map((phase, phaseIdx) => {
                        const phaseNodes = allNodes.filter((n) => n.phaseId === phase.phaseId);
                        if (phaseNodes.length === 0) return null;

                        return (
                            <motion.div
                                key={phase.phaseId}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: phaseIdx * 0.1 }}
                                className="space-y-4"
                            >
                                {/* Phase Header */}
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center justify-center size-8 rounded-lg bg-primary-100 dark:bg-dark-primary-100 text-primary-600 dark:text-dark-primary-600 text-xs font-bold">
                                        {phase.phaseId}
                                    </div>
                                    <h5 className="text-base-900 dark:text-dark-base-900">
                                        {t(phase.translationKey)}
                                    </h5>
                                    <div className="flex-1 h-px bg-base-200 dark:bg-dark-base-200" />
                                </div>

                                {/* Nodes Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                                    {phaseNodes.map((node, nodeIdx) => {
                                        const prog = graphState.nodes.find(
                                            (n) => n.nodeId === node.id
                                        );
                                        const status = prog?.status ?? "locked";
                                        const style = STATUS_STYLES[status] || STATUS_STYLES.locked;
                                        const isClickable =
                                            status === "available" || status === "in_progress";

                                        return (
                                            <motion.button
                                                key={node.id}
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{
                                                    delay: phaseIdx * 0.05 + nodeIdx * 0.04,
                                                }}
                                                onClick={() => {
                                                    if (isClickable && prog) {
                                                        setSelectedNode({ node, index: nodeIdx });
                                                    }
                                                }}
                                                disabled={!isClickable}
                                                whileHover={isClickable ? { scale: 1.03 } : {}}
                                                whileTap={isClickable ? { scale: 0.97 } : {}}
                                                className={`w-full text-left flex flex-col gap-3 p-4 rounded-2xl border-2 transition-all duration-200 ${style.bg} ${style.border} ${
                                                    isClickable
                                                        ? "cursor-pointer hover:shadow-md"
                                                        : "cursor-default opacity-60"
                                                }`}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <Icon
                                                        icon={style.icon}
                                                        className={`size-5 ${style.iconColor}`}
                                                    />
                                                    <div className="flex items-center gap-1">
                                                        {Array.from({
                                                            length: node.difficulty,
                                                        }).map((_, i) => (
                                                            <div
                                                                key={i}
                                                                className="size-1.5 rounded-full bg-primary-400 dark:bg-dark-primary-400"
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-base-900 dark:text-dark-base-900 leading-snug">
                                                        {t(node.translationKey)}
                                                    </p>
                                                    <p className="text-xs text-base-400 dark:text-dark-base-400 mt-1">
                                                        {node.baseHours}h •{" "}
                                                        {prog?.primaryFormatUsed ??
                                                            node.supportedFormats[0]}
                                                    </p>
                                                </div>
                                            </motion.button>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Skill Node Modal */}
            {selectedNode && selectedModal && (
                <SkillNodeModal
                    isOpen={!!selectedNode}
                    onClose={() => setSelectedNode(null)}
                    nodeData={selectedNode.node}
                    progress={selectedModal}
                    onComplete={handleNodeComplete}
                />
            )}
        </div>
    );
}
