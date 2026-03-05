"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface StepTwoProps {
    onSelect: (experience: string) => void;
    selectedExperience: string | null;
}

const experiences = [
    { id: "none", descKey: "onboarding.exp_none" },
    { id: "basics", descKey: "onboarding.exp_basics" },
    { id: "build", descKey: "onboarding.exp_build" },
    { id: "scale", descKey: "onboarding.exp_scale" },
];

export function StepTwoExperience({ onSelect, selectedExperience }: StepTwoProps) {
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
        hidden: { opacity: 0, y: 20 },
        show: {
            opacity: 1,
            y: 0,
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
                    {t("onboarding.step2_title")}
                </h4>
                <p className="text-base-500 dark:text-dark-base-500">
                    {t("onboarding.step2_subtitle")}
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {experiences.map((item) => {
                    const isSelected = selectedExperience === item.id;
                    return (
                        <motion.button
                            key={item.id}
                            variants={itemVars as any}
                            onClick={() => onSelect(item.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`relative flex items-center px-6 py-5 rounded-3xl border text-left transition-all duration-200 hover:cursor-pointer focus:outline-none group ${
                                isSelected
                                    ? "bg-primary-100 dark:bg-dark-primary-100 border-primary-500 dark:border-dark-primary-500"
                                    : "bg-base-100 dark:bg-dark-base-100 border-transparent hover:bg-primary-100 dark:hover:bg-dark-base-100"
                            }`}
                        >
                            <h6
                                className={`transition-colors duration-200 ${
                                    isSelected
                                        ? "text-base-950 dark:text-dark-base-950"
                                        : "text-base-950 dark:text-dark-base-950"
                                }`}
                            >
                                {t(item.descKey)}
                            </h6>
                        </motion.button>
                    );
                })}
            </div>
        </motion.div>
    );
}
