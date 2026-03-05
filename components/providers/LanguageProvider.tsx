"use client";

import React, { createContext, useContext, useState } from "react";
import { loginContent } from "@/data/language/auth/login";
import { registerContent } from "@/data/language/auth/register";
import { forgotPasswordContent } from "@/data/language/auth/forgotPassword";
import { resetPasswordContent } from "@/data/language/auth/resetPassword";
import { otpContent } from "@/data/language/auth/otp";
import { onboardingContent } from "@/data/language/onboarding";
import { roadmapContent } from "@/data/language/roadmap";

export type Language = "en" | "es" | "fr" | "hi" | "gu";

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Helper function to merge translations
const mergeTranslations = () => {
    const languages: Language[] = ["en", "es", "fr", "hi", "gu"];
    const merged: Record<Language, Record<string, string>> = {
        en: {},
        es: {},
        fr: {},
        hi: {},
        gu: {},
    };

    languages.forEach((lang) => {
        merged[lang] = {
            // Login content prefixed with 'login.'
            ...Object.entries(loginContent[lang] || {}).reduce(
                (acc, [key, value]) => ({
                    ...acc,
                    [`login.${key}`]: value,
                }),
                {}
            ),

            // Register content prefixed with 'register.'
            ...Object.entries(registerContent[lang] || {}).reduce(
                (acc, [key, value]) => ({
                    ...acc,
                    [`register.${key}`]: value,
                }),
                {}
            ),

            // Forgot Password content with 'forgotPassword.'
            ...Object.entries(forgotPasswordContent[lang] || {}).reduce(
                (acc, [key, value]) => ({
                    ...acc,
                    [`forgotPassword.${key}`]: value,
                }),
                {}
            ),

            // Reset Password content with 'resetPassword.'
            ...Object.entries(resetPasswordContent[lang] || {}).reduce(
                (acc, [key, value]) => ({
                    ...acc,
                    [`resetPassword.${key}`]: value,
                }),
                {}
            ),

            // OTP content with 'otp.'
            ...Object.entries(otpContent[lang] || {}).reduce(
                (acc, [key, value]) => ({
                    ...acc,
                    [`otp.${key}`]: value,
                }),
                {}
            ),

            // Onboarding content with 'onboarding.'
            ...Object.entries(onboardingContent[lang] || {}).reduce(
                (acc, [key, value]) => ({
                    ...acc,
                    [`onboarding.${key}`]: value,
                }),
                {}
            ),

            // Roadmap content — keys already contain full namespace (e.g. 'roadmap.blueprints.fullstack')
            // Spread directly without adding another 'roadmap.' prefix
            ...(roadmapContent[lang] || {}),

            // Keep simple keys for backward compatibility if needed, though we should migrate to namespaces
            ...loginContent[lang], // Fallback for existing direct calls
        };
    });

    return merged;
};

export const translations = mergeTranslations();

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>("en");

    React.useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const t = (key: string) => {
        return translations[language]?.[key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
