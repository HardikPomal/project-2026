"use client";

import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface StepThreeProps {
    onSelect: (time: string) => void;
    selectedTime: string | null;
}

const timeCommitments = [
    {
        id: "2-3",
        descKey: "onboarding.time_2",
        icon: "solar:clock-circle-bold-duotone",
    },
    {
        id: "5",
        descKey: "onboarding.time_5",
        icon: "solar:stopwatch-play-bold-duotone",
    },
    {
        id: "10",
        descKey: "onboarding.time_10",
        icon: "solar:alarm-bold-duotone",
    },
    {
        id: "20+",
        descKey: "onboarding.time_20",
        icon: "solar:fire-bold-duotone",
        highlight: true,
    },
];

export function StepThreeTime({ onSelect, selectedTime }: StepThreeProps) {
    const { t } = useLanguage();

    const containerVars = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
        exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
    };

    const itemVars = {
        hidden: { opacity: 0, scale: 0.9 },
        show: {
            opacity: 1,
            scale: 1,
            transition: { type: "spring", stiffness: 300, damping: 24 },
        },
    };

    return (
        <motion.div
            variants={containerVars}
            initial="hidden"
            animate="show"
            exit="exit"
            className="space-y-6 lg:space-y-12"
        >
            <div className="text-left space-y-2">
                <h4 className="text-base-950 dark:text-dark-base-950">
                    {t("onboarding.step3_title")}
                </h4>
                <p className="text-base-500 dark:text-dark-base-500">
                    {t("onboarding.step3_subtitle")}
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {timeCommitments.map((item) => {
                    const isSelected = selectedTime === item.id;
                    return (
                        <motion.button
                            key={item.id}
                            variants={itemVars as any}
                            onClick={() => onSelect(item.id)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`space-y-5 flex flex-col items-center hover:cursor-pointer justify-center p-5 rounded-3xl border transition-all duration-300 ${
                                isSelected
                                    ? "bg-primary-100 dark:bg-dark-primary-100 border-primary-500 dark:border-dark-primary-500"
                                    : "bg-base-100 dark:bg-dark-base-100 border-transparent hover:bg-primary-100 dark:hover:bg-dark-base-100"
                            }`}
                        >
                            <div
                                className={`flex items-center justify-center p-2 shrink-0 rounded-full transition-colors duration-200 ${
                                    isSelected
                                        ? "bg-base-50 dark:bg-dark-base-50 text-primary-500"
                                        : "bg-base-50 dark:bg-dark-base-50 text-base-500 group-hover:bg-primary-500 group-hover:text-base-50"
                                }`}
                            >
                                <Icon icon={item.icon} className="size-6" />
                            </div>
                            <span
                                className={`h5-text transition-colors duration-200 ${
                                    isSelected
                                        ? "text-base-950 dark:text-dark-base-950"
                                        : "text-base-950 dark:text-dark-base-950"
                                }`}
                            >
                                {t(item.descKey)}
                            </span>
                        </motion.button>
                    );
                })}
            </div>
        </motion.div>
    );
}
