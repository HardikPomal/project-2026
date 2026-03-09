"use client";

import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";

export function PlatformHeader() {
    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-dark-base-100/80 backdrop-blur-md border-b border-base-200 dark:border-dark-base-200 z-40 flex items-center justify-between px-4 sm:px-8"
        >
            <div className="flex items-center gap-3">
                <Link href="/dashboard" className="flex items-center gap-2">
                    <div className="size-8 rounded-xl bg-linear-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/20">
                        P
                    </div>
                    <span className="font-bold text-lg hidden sm:block">Platform</span>
                </Link>
            </div>

            <div className="flex items-center gap-4">
                <LanguageToggle />
                <ThemeToggle />
                <button className="size-10 rounded-full bg-base-100 dark:bg-dark-base-100 border border-base-200 dark:border-dark-base-200 flex items-center justify-center hover:bg-base-200 dark:hover:bg-dark-base-200 transition-colors">
                    <Icon
                        icon="solar:user-bold-duotone"
                        className="size-5 text-base-600 dark:text-dark-base-600"
                    />
                </button>
            </div>
        </motion.header>
    );
}
