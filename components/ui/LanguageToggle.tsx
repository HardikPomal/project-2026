"use client";

import * as React from "react";
import { useLanguage, Language } from "@/components/providers/LanguageProvider";
import { Icon } from "@iconify/react";
import Button from "./Button";

export function LanguageToggle({ className }: { className?: string }) {
    const { language, setLanguage } = useLanguage();
    const [isOpen, setIsOpen] = React.useState(false);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const languages: { code: Language; label: string }[] = [
        { code: "en", label: "English" },
        { code: "es", label: "Español" },
        { code: "fr", label: "Français" },
        { code: "hi", label: "Hindi" },
        { code: "gu", label: "Gujarati" },
    ];

    return (
        <div className={`relative ${className}`} ref={dropdownRef}>
            <Button
                variant="outline"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Select language"
                className="rounded-full px-3! py-2! hover:scale-[1]"
            >
                <span className="p-text text-base-950 dark:text-dark-base-950 uppercase align-middle inline-block">
                    {language}
                </span>
                <Icon
                    icon="solar:alt-arrow-down-outline"
                    className={`size-4 text-base-950 dark:text-dark-base-950 transition-transform ${
                        isOpen ? "rotate-180" : ""
                    }`}
                />
            </Button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-base-50 dark:bg-dark-base-50 rounded-xl shadow-lg border border-base-200 dark:border-dark-base-800 overflow-hidden z-20">
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => {
                                setLanguage(lang.code);
                                setIsOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm hover:bg-base-100 dark:hover:bg-dark-base-100 transition-colors ${
                                language === lang.code
                                    ? "text-primary-600 dark:text-dark-primary-500 font-medium"
                                    : "text-base-700 dark:text-dark-base-700"
                            }`}
                        >
                            {lang.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
