"use client";

import Link from "next/link";
// import LogoPrimary from "@@/public/assets/logo/primary/PLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { PLogo } from "@/public/assets/logo/primary/PLogo";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            {/* Header Container */}
            <header className="w-full flex justify-between items-center py-6 container">
                {/* Logo Area */}
                <Link href="/" className="hover:opacity-80 transition-opacity">
                    <PLogo className="h-8 w-auto text-base-950 dark:text-dark-base-950" />
                </Link>

                {/* Action Area (Theme + Language) */}
                <div className="flex items-center gap-4">
                    <LanguageToggle />
                    <ThemeToggle />
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex flex-col justify-center items-center">{children}</main>
        </>
    );
}
