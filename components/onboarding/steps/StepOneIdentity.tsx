"use client";

import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface StepOneProps {
    onSelect: (identity: string) => void;
    selectedIdentity: string | null;
}

const identities = [
    {
        id: "frontend",
        titleKey: "onboarding.identity_frontend",
        descKey: "onboarding.identity_frontend_desc",
        icon: "solar:window-frame-bold-duotone",
    },
    {
        id: "backend",
        titleKey: "onboarding.identity_backend",
        descKey: "onboarding.identity_backend_desc",
        icon: "solar:server-square-bold-duotone",
    },
    {
        id: "fullstack",
        titleKey: "onboarding.identity_fullstack",
        descKey: "onboarding.identity_fullstack_desc",
        icon: "solar:monitor-smartphone-bold-duotone",
    },
    {
        id: "app",
        titleKey: "onboarding.identity_app",
        descKey: "onboarding.identity_app_desc",
        icon: "solar:smartphone-2-bold-duotone",
    },
    {
        id: "devops",
        titleKey: "onboarding.identity_devops",
        descKey: "onboarding.identity_devops_desc",
        icon: "solar:cloud-bold-duotone",
    },
    {
        id: "ai",
        titleKey: "onboarding.identity_ai",
        descKey: "onboarding.identity_ai_desc",
        icon: "solar:cpu-bold-duotone",
    },
];

export function StepOneIdentity({ onSelect, selectedIdentity }: StepOneProps) {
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
                    {t("onboarding.step1_title")}
                </h4>
                <p className="text-base-500 dark:text-dark-base-500">
                    {t("onboarding.step1_subtitle")}
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {identities.map((item) => {
                    const isSelected = selectedIdentity === item.id;
                    return (
                        <motion.button
                            key={item.id}
                            variants={itemVars as any}
                            onClick={() => onSelect(item.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`space-y-5 flex flex-col items-start p-5 rounded-3xl border text-left transition-all duration-200 focus:outline-none group hover:cursor-pointer ${
                                isSelected
                                    ? `bg-primary-100 dark:bg-dark-primary-100 border-primary-500 dark:border-dark-primary-500`
                                    : `bg-base-100 dark:bg-dark-base-100 border-transparent hover:bg-primary-100 dark:hover:bg-dark-primary-100`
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
                            <div className="space-y-2">
                                <h5
                                    className={`transition-colors duration-200 ${
                                        isSelected
                                            ? "text-base-950 dark:text-dark-base-950"
                                            : "text-base-950 dark:text-dark-base-950"
                                    }`}
                                >
                                    {t(item.titleKey)}
                                </h5>
                                <p
                                    className={`leading-relaxed transition-colors duration-200 ${
                                        isSelected
                                            ? "text-base-950 dark:text-dark-base-950"
                                            : "text-base-500 dark:text-dark-base-500 group-hover:text-base-950 dark:group-hover:text-dark-base-950"
                                    }`}
                                >
                                    {t(item.descKey)}
                                </p>
                            </div>
                        </motion.button>
                    );
                })}
            </div>
        </motion.div>
    );
}
