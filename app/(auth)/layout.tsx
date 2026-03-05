"use client";

import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen h-screen overflow-hidden">
            {/* ── Left Column: Hero Video ── */}
            <div className="hidden lg:block lg:w-[60%] xl:w-[58%] relative overflow-hidden shrink-0">
                <video
                    className="absolute inset-0 w-full h-full object-cover"
                    src="/assets/videos/Hero_Video.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                />
                {/* Subtle vignette overlay for depth */}
                <div className="absolute inset-0 bg-linear-to-r from-black/10 via-transparent to-black/20 pointer-events-none" />
            </div>

            {/* ── Right Column: Form Panel ── */}
            <div className="flex-1 relative flex flex-col bg-base-50 dark:bg-dark-base-50 transition-colors duration-300 overflow-y-auto">
                {/* Floating controls: ThemeToggle (top-left) + LanguageToggle (top-right) */}
                <div className="absolute top-6 left-6 z-10">
                    <ThemeToggle />
                </div>
                <div className="absolute top-6 right-6 z-10">
                    <LanguageToggle />
                </div>

                {/* Vertically centered form content */}
                <div className="flex flex-1 flex-col items-center justify-center px-8 sm:px-12 xl:px-16 py-20">
                    <div className="w-full max-w-sm">{children}</div>
                </div>
            </div>
        </div>
    );
}
