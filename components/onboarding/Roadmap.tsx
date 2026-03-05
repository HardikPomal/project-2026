"use client";

import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { UserGraphState } from "@/types/roadmap";
import { CORE_BLUEPRINTS } from "@/data/roadmap/blueprints";
import Button from "@/components/ui/Button";
import SolarIcon from "@/components/ui/SolarIcon";

interface RoadmapProps {
    graphState: UserGraphState;
    onStart: () => void;
}

// Map time selections back to labels
const TIME_LABELS: Record<string, string> = {
    "2-3": "2-3 hrs / week",
    "5": "5 hrs / week",
    "10": "10 hrs / week",
    "20+": "20+ hrs / week",
};

const COMPLETION_ESTIMATE: Record<string, Record<string, string>> = {
    "2-3": {
        never_coded: "18-24 months",
        know_basics: "14-18 months",
        can_build: "9-12 months",
        scalable_systems: "6-9 months",
    },
    "5": {
        never_coded: "12-16 months",
        know_basics: "9-12 months",
        can_build: "6-9 months",
        scalable_systems: "4-6 months",
    },
    "10": {
        never_coded: "8-10 months",
        know_basics: "6-8 months",
        can_build: "4-6 months",
        scalable_systems: "3-4 months",
    },
    "20+": {
        never_coded: "4-6 months",
        know_basics: "3-4 months",
        can_build: "2-3 months",
        scalable_systems: "1-2 months",
    },
};

const PHASE_ICONS: Record<number, string> = {
    1: "solar:book-open-bold-duotone",
    2: "solar:code-square-bold-duotone",
    3: "solar:rocket-bold-duotone",
    4: "solar:crown-bold-duotone",
};

export function Roadmap({ graphState, onStart }: RoadmapProps) {
    const { t } = useLanguage();

    const blueprint =
        CORE_BLUEPRINTS.find((b) => b.pathType === graphState.profile.selectedPath) ||
        CORE_BLUEPRINTS[2];

    const trackName = t(blueprint.translationKey);
    const weeklyTime = TIME_LABELS[graphState.profile.weeklyHours] || "5 hrs / week";
    const estimatedCompletion =
        COMPLETION_ESTIMATE[graphState.profile.weeklyHours]?.[graphState.profile.experienceLevel] ||
        "6-12 months";

    const firstPhase = blueprint.phases[0];
    const firstMilestone = firstPhase ? t(firstPhase.translationKey) : "—";

    const containerVars = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } },
    };
    const itemVars = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 22 } },
    };

    return (
        <motion.div
            variants={containerVars}
            initial="hidden"
            animate="show"
            className="space-y-8 pb-12"
        >
            {/* Header */}
            <motion.div variants={itemVars as any} className="text-center space-y-3 py-6">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                    className="inline-flex items-center justify-center size-16 rounded-full bg-primary-100 dark:bg-dark-primary-100 mb-2"
                >
                    <Icon
                        icon="solar:rocket-bold-duotone"
                        className="size-9 text-primary-600 dark:text-dark-primary-600"
                    />
                </motion.div>
                <h3 className="text-base-950 dark:text-dark-base-950">
                    {t("onboarding.step6_ready")}
                </h3>
                <p className="text-base-500 dark:text-dark-base-500 max-w-sm mx-auto">
                    {t("onboarding.step6_roadmap_desc").replace("{{track}}", trackName)}
                </p>
            </motion.div>

            {/* Stats Row */}
            <motion.div
                variants={itemVars as any}
                className="grid grid-cols-2 lg:grid-cols-4 gap-3"
            >
                {[
                    {
                        label: t("onboarding.step6_track"),
                        value: trackName,
                        icon: "solar:target-bold-duotone",
                    },
                    {
                        label: t("onboarding.step6_commitment"),
                        value: weeklyTime,
                        icon: "solar:clock-circle-bold-duotone",
                    },
                    {
                        label: t("onboarding.step6_completion"),
                        value: estimatedCompletion,
                        icon: "solar:calendar-bold-duotone",
                    },
                    {
                        label: t("onboarding.step6_milestone"),
                        value: firstMilestone,
                        icon: "solar:flag-bold-duotone",
                    },
                ].map((stat) => (
                    <div
                        key={stat.label}
                        className="flex flex-col gap-2 p-4 rounded-2xl bg-base-100 dark:bg-dark-base-100"
                    >
                        <Icon
                            icon={stat.icon}
                            className="size-5 text-primary-500 dark:text-dark-primary-500"
                        />
                        <p className="text-xs text-base-500 dark:text-dark-base-500 font-medium">
                            {stat.label}
                        </p>
                        <p className="text-sm font-semibold text-base-900 dark:text-dark-base-900 leading-snug">
                            {stat.value}
                        </p>
                    </div>
                ))}
            </motion.div>

            {/* Phase Breakdown */}
            <motion.div variants={itemVars as any} className="space-y-3">
                <h5 className="text-base-950 dark:text-dark-base-950">
                    {t("onboarding.step6_roadmap_title")}
                </h5>
                <div className="space-y-2">
                    {blueprint.phases.map((phase, idx) => (
                        <motion.div
                            key={phase.phaseId}
                            variants={itemVars as any}
                            className="flex items-center gap-4 p-4 rounded-2xl bg-base-100 dark:bg-dark-base-100 group"
                        >
                            {/* Phase number/icon */}
                            <div className="shrink-0 flex items-center justify-center size-10 rounded-xl bg-base-200 dark:bg-dark-base-200 text-primary-500 dark:text-dark-primary-500">
                                <Icon
                                    icon={PHASE_ICONS[phase.phaseId] || "solar:layers-bold-duotone"}
                                    className="size-5"
                                />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-base-900 dark:text-dark-base-900 truncate">
                                    {t(phase.translationKey)}
                                </p>
                                <p className="text-xs text-base-400 dark:text-dark-base-400 mt-0.5">
                                    {phase.nodes.length} modules
                                </p>
                            </div>
                            {/* Phase line connector */}
                            {idx < blueprint.phases.length - 1 && (
                                <div className="shrink-0 h-px w-4 bg-base-300 dark:bg-dark-base-300" />
                            )}
                            <Icon
                                icon="solar:arrow-right-linear"
                                className="shrink-0 size-4 text-base-300 dark:text-dark-base-300"
                            />
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* CTA */}
            <motion.div variants={itemVars as any} className="flex justify-center pt-4">
                <Button onClick={onStart} className="w-full sm:w-auto sm:min-w-48">
                    {t("onboarding.step6_start_journey")}
                    <SolarIcon icon="solar:rocket-bold-duotone" size={18} />
                </Button>
            </motion.div>
        </motion.div>
    );
}
