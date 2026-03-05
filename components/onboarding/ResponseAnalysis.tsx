"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface ResponseAnalysisProps {
    onComplete: () => void;
}

const ANALYSIS_STEPS_KEYS = [
    "onboarding.step6_eval_identity",
    "onboarding.step6_map_skills",
    "onboarding.step6_est_completion",
    "onboarding.step6_sel_tech",
    "onboarding.step6_gen_roadmap",
];

const STEP_DELAY_MS = 900;

export function ResponseAnalysis({ onComplete }: ResponseAnalysisProps) {
    const { t } = useLanguage();
    const [activeIndex, setActiveIndex] = useState(0);
    const [completedIndices, setCompletedIndices] = useState<number[]>([]);

    useEffect(() => {
        let step = 0;
        const advance = () => {
            if (step >= ANALYSIS_STEPS_KEYS.length) {
                // All steps done — brief pause then call complete
                setTimeout(onComplete, 700);
                return;
            }
            setActiveIndex(step);
            setTimeout(() => {
                setCompletedIndices((prev) => [...prev, step]);
                step++;
                setTimeout(advance, 300);
            }, STEP_DELAY_MS);
        };
        const start = setTimeout(advance, 400);
        return () => clearTimeout(start);
    }, [onComplete]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] py-16 px-4">
            {/* Pulsing logo/orb */}
            <motion.div
                className="relative mb-12"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <motion.div
                    className="size-24 rounded-full bg-linear-to-br from-primary-400 to-primary-600 dark:from-dark-primary-400 dark:to-dark-primary-600 flex items-center justify-center shadow-2xl"
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <Icon icon="solar:cpu-bold-duotone" className="size-12 text-white" />
                </motion.div>
                {/* Rings */}
                {[1, 2].map((i) => (
                    <motion.div
                        key={i}
                        className="absolute inset-0 rounded-full border border-primary-400/30 dark:border-dark-primary-400/30"
                        animate={{ scale: [1, 1.5 + i * 0.3], opacity: [0.5, 0] }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.5,
                            ease: "easeOut",
                        }}
                    />
                ))}
            </motion.div>

            {/* Title */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center mb-10"
            >
                <h3 className="text-base-950 dark:text-dark-base-950 mb-2">
                    {t("onboarding.step6_response_analysis")}
                </h3>
                <p className="text-base-500 dark:text-dark-base-500">
                    {t("onboarding.step6_crafting_plan")}
                </p>
            </motion.div>

            {/* Steps list */}
            <div className="w-full max-w-sm space-y-3">
                {ANALYSIS_STEPS_KEYS.map((key, index) => {
                    const isCompleted = completedIndices.includes(index);
                    const isActive = activeIndex === index && !isCompleted;

                    return (
                        <AnimatePresence key={key}>
                            {index <= activeIndex && (
                                <motion.div
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className={`flex items-center gap-3 p-3 rounded-xl transition-colors duration-300 ${
                                        isCompleted
                                            ? "bg-primary-50 dark:bg-dark-primary-50"
                                            : isActive
                                              ? "bg-base-100 dark:bg-dark-base-100"
                                              : "bg-base-100 dark:bg-dark-base-100"
                                    }`}
                                >
                                    <div className="shrink-0 size-6 flex items-center justify-center">
                                        {isCompleted ? (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 400,
                                                    damping: 18,
                                                }}
                                            >
                                                <Icon
                                                    icon="solar:check-circle-bold"
                                                    className="size-6 text-primary-500 dark:text-dark-primary-500"
                                                />
                                            </motion.div>
                                        ) : isActive ? (
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{
                                                    duration: 1,
                                                    repeat: Infinity,
                                                    ease: "linear",
                                                }}
                                            >
                                                <Icon
                                                    icon="solar:spinner-bold"
                                                    className="size-5 text-primary-400 dark:text-dark-primary-400"
                                                />
                                            </motion.div>
                                        ) : (
                                            <div className="size-5 rounded-full border-2 border-base-300 dark:border-dark-base-300" />
                                        )}
                                    </div>
                                    <span
                                        className={`text-sm transition-colors duration-300 ${
                                            isCompleted
                                                ? "text-primary-700 dark:text-dark-primary-700 font-medium"
                                                : isActive
                                                  ? "text-base-900 dark:text-dark-base-900 font-medium"
                                                  : "text-base-400 dark:text-dark-base-400"
                                        }`}
                                    >
                                        {t(key)}
                                    </span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    );
                })}
            </div>
        </div>
    );
}
