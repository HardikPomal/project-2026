"use client";

import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface StepFourProps {
    onSelect: (styles: string[]) => void;
    selectedStyles: string[];
}

// Master list of learning styles available for selection
const learningStyles = [
    {
        id: "video",
        descKey: "onboarding.style_video",
        icon: "solar:play-circle-bold-duotone",
    },
    {
        id: "handsOn",
        descKey: "onboarding.style_handsOn",
        icon: "solar:keyboard-bold-duotone",
    },
    {
        id: "reading",
        descKey: "onboarding.style_reading",
        icon: "solar:book-bookmark-bold-duotone",
    },
    {
        id: "challenges",
        descKey: "onboarding.style_challenges",
        icon: "solar:cup-star-bold-duotone",
    },
];

export function StepFourStyle({ onSelect, selectedStyles }: StepFourProps) {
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
                    {t("onboarding.step4_title")}
                </h4>
                <p className="text-base-500 dark:text-dark-base-500">
                    {t("onboarding.step4_subtitle")}
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
                {learningStyles.map((item) => {
                    const isSelected = selectedStyles.includes(item.id);

                    const toggleSelection = () => {
                        if (isSelected) {
                            onSelect(selectedStyles.filter((id) => id !== item.id));
                        } else {
                            onSelect([...selectedStyles, item.id]);
                        }
                    };

                    return (
                        <motion.button
                            key={item.id}
                            variants={itemVars as any}
                            onClick={toggleSelection}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`relative space-x-5 flex items-center px-5 py-4 sm:px-6 sm:py-5 rounded-3xl border text-left transition-all duration-300 focus:outline-none hover:cursor-pointer group ${
                                isSelected
                                    ? "bg-primary-100 dark:bg-dark-primary-100 border-primary-500"
                                    : "bg-base-100 dark:bg-dark-base-100 border-transparent hover:bg-primary-100 dark:hover:bg-dark-primary-100"
                            }`}
                        >
                            <div
                                className={`shrink-0 flex items-center justify-center p-2 rounded-full transition-colors duration-200 bg-base-50 dark:bg-dark-base-50 ${
                                    isSelected
                                        ? "text-primary-500"
                                        : "text-base-500 dark:text-dark-base-500 group-hover:bg-primary-500 dark:group-hover:bg-dark-primary-500 group-hover:text-base-50 dark:group-hover:text-dark-base-50"
                                }`}
                            >
                                <Icon icon={item.icon} className="size-5 sm:size-6" />
                            </div>
                            <span
                                className={`h6-text transition-colors duration-200 pr-8 ${
                                    isSelected
                                        ? "text-base-950 dark:text-dark-base-950"
                                        : "text-base-950 dark:text-dark-base-950"
                                }`}
                            >
                                {t(item.descKey)}
                            </span>
                            {isSelected && (
                                <div className="absolute right-5 sm:right-6 text-primary-700 dark:text-dark-primary-700 flex items-center justify-center">
                                    <Icon
                                        icon="solar:check-circle-bold"
                                        className="size-5 sm:size-6"
                                    />
                                </div>
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </motion.div>
    );
}
