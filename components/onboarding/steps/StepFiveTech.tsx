"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface StepFiveProps {
    onSelect: (techs: string[]) => void;
    selectedTechs: string[];
    identity: string | null;
}

interface Tech {
    id: string;
    name: string;
    icon: string;
    category: string;
    tags: string[]; // identity tags
}

const ALL_TECHS: Tech[] = [
    // Web
    {
        id: "html_css",
        name: "HTML & CSS",
        icon: "logos:html-5",
        category: "web",
        tags: ["frontend", "fullstack"],
    },
    {
        id: "javascript",
        name: "JavaScript",
        icon: "logos:javascript",
        category: "web",
        tags: ["frontend", "fullstack", "backend"],
    },
    {
        id: "typescript",
        name: "TypeScript",
        icon: "logos:typescript-icon",
        category: "web",
        tags: ["frontend", "fullstack", "backend"],
    },
    {
        id: "react",
        name: "React",
        icon: "logos:react",
        category: "frontend",
        tags: ["frontend", "fullstack"],
    },
    {
        id: "nextjs",
        name: "Next.js",
        icon: "logos:nextjs-icon",
        category: "frontend",
        tags: ["frontend", "fullstack"],
    },
    {
        id: "tailwind",
        name: "Tailwind CSS",
        icon: "logos:tailwindcss-icon",
        category: "frontend",
        tags: ["frontend", "fullstack"],
    },
    { id: "vue", name: "Vue.js", icon: "logos:vue", category: "frontend", tags: ["frontend"] },
    // Backend
    {
        id: "nodejs",
        name: "Node.js",
        icon: "logos:nodejs-icon",
        category: "backend",
        tags: ["backend", "fullstack"],
    },
    {
        id: "python",
        name: "Python",
        icon: "logos:python",
        category: "backend",
        tags: ["backend", "fullstack", "ai"],
    },
    { id: "go", name: "Go", icon: "logos:go", category: "backend", tags: ["backend", "devops"] },
    { id: "rust", name: "Rust", icon: "logos:rust", category: "backend", tags: ["backend"] },
    { id: "java", name: "Java", icon: "logos:java", category: "backend", tags: ["backend", "app"] },
    // Databases
    {
        id: "postgresql",
        name: "PostgreSQL",
        icon: "logos:postgresql",
        category: "database",
        tags: ["backend", "fullstack"],
    },
    {
        id: "mongodb",
        name: "MongoDB",
        icon: "logos:mongodb-icon",
        category: "database",
        tags: ["backend", "fullstack"],
    },
    {
        id: "redis",
        name: "Redis",
        icon: "logos:redis",
        category: "database",
        tags: ["backend", "fullstack"],
    },
    // AI/ML
    { id: "pytorch", name: "PyTorch", icon: "logos:pytorch-icon", category: "ai", tags: ["ai"] },
    {
        id: "tensorflow",
        name: "TensorFlow",
        icon: "logos:tensorflow",
        category: "ai",
        tags: ["ai"],
    },
    {
        id: "langchain",
        name: "LangChain",
        icon: "solar:cpu-bolt-bold-duotone",
        category: "ai",
        tags: ["ai"],
    },
    // DevOps
    {
        id: "docker",
        name: "Docker",
        icon: "logos:docker-icon",
        category: "devops",
        tags: ["devops", "fullstack", "backend"],
    },
    {
        id: "kubernetes",
        name: "Kubernetes",
        icon: "logos:kubernetes",
        category: "devops",
        tags: ["devops"],
    },
    {
        id: "aws",
        name: "AWS",
        icon: "logos:aws",
        category: "devops",
        tags: ["devops", "backend", "fullstack"],
    },
    {
        id: "github_actions",
        name: "GitHub Actions",
        icon: "logos:github-actions",
        category: "devops",
        tags: ["devops"],
    },
    {
        id: "terraform",
        name: "Terraform",
        icon: "logos:terraform-icon",
        category: "devops",
        tags: ["devops"],
    },
    // Mobile
    {
        id: "react_native",
        name: "React Native",
        icon: "logos:react",
        category: "mobile",
        tags: ["app"],
    },
    { id: "flutter", name: "Flutter", icon: "logos:flutter", category: "mobile", tags: ["app"] },
    { id: "swift", name: "Swift", icon: "logos:swift", category: "mobile", tags: ["app"] },
    { id: "kotlin", name: "Kotlin", icon: "logos:kotlin-icon", category: "mobile", tags: ["app"] },
    // Tools
    {
        id: "git",
        name: "Git",
        icon: "logos:git-icon",
        category: "tools",
        tags: ["frontend", "backend", "fullstack", "ai", "devops", "app"],
    },
    {
        id: "graphql",
        name: "GraphQL",
        icon: "logos:graphql",
        category: "tools",
        tags: ["backend", "fullstack", "frontend"],
    },
];

export function StepFiveTech({ onSelect, selectedTechs, identity }: StepFiveProps) {
    const { t } = useLanguage();
    const [search, setSearch] = useState("");

    const recommendedTechs = useMemo(() => {
        if (!identity) return [];
        return ALL_TECHS.filter((tech) => tech.tags.includes(identity));
    }, [identity]);

    const filteredAll = useMemo(() => {
        const query = search.toLowerCase();
        if (!query) return ALL_TECHS;
        return ALL_TECHS.filter((tech) => tech.name.toLowerCase().includes(query));
    }, [search]);

    const toggleTech = (id: string) => {
        if (selectedTechs.includes(id)) {
            onSelect(selectedTechs.filter((t) => t !== id));
        } else {
            onSelect([...selectedTechs, id]);
        }
    };

    const containerVars = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.05 } },
    };
    const itemVars = {
        hidden: { opacity: 0, scale: 0.9 },
        show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
    };

    const TechCard = ({ tech }: { tech: Tech }) => {
        const isSelected = selectedTechs.includes(tech.id);
        return (
            <motion.button
                key={tech.id}
                variants={itemVars as any}
                onClick={() => toggleTech(tech.id)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex flex-col items-center gap-3 p-4 rounded-2xl border text-center transition-all duration-200 focus:outline-none hover:cursor-pointer ${
                    isSelected
                        ? "bg-primary-100 dark:bg-dark-primary-100 border-primary-500 dark:border-dark-primary-500"
                        : "bg-base-100 dark:bg-dark-base-100 border-transparent hover:bg-primary-50 dark:hover:bg-dark-primary-50"
                }`}
            >
                {isSelected && (
                    <div className="absolute top-2 right-2 text-primary-600 dark:text-dark-primary-600">
                        <Icon icon="solar:check-circle-bold" className="size-4" />
                    </div>
                )}
                <div className="size-9 flex items-center justify-center">
                    <Icon icon={tech.icon} className="size-8" />
                </div>
                <span className="text-xs font-medium text-base-700 dark:text-dark-base-700 leading-tight">
                    {tech.name}
                </span>
            </motion.button>
        );
    };

    return (
        <motion.div
            variants={containerVars}
            initial="hidden"
            animate="show"
            className="space-y-8 lg:space-y-10"
        >
            <div className="text-left space-y-2">
                <h4 className="text-base-950 dark:text-dark-base-950">
                    {t("onboarding.step5_title")}
                </h4>
                <p className="text-base-500 dark:text-dark-base-500">
                    {t("onboarding.step5_subtitle")}
                </p>
            </div>

            {/* Search */}
            <div className="relative">
                <Icon
                    icon="solar:magnifer-linear"
                    className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-base-400 dark:text-dark-base-400"
                />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={t("onboarding.tech_search")}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-base-100 dark:bg-dark-base-100 border border-transparent focus:border-primary-400 dark:focus:border-dark-primary-400 text-base-900 dark:text-dark-base-900 placeholder:text-base-400 dark:placeholder:text-dark-base-400 outline-none transition-colors duration-200"
                />
            </div>

            {/* Recommended Section */}
            {!search && recommendedTechs.length > 0 && (
                <div className="space-y-4">
                    <p className="text-sm font-semibold text-primary-600 dark:text-dark-primary-600 uppercase tracking-widest">
                        {t("onboarding.tech_recommended")}
                    </p>
                    <motion.div
                        variants={containerVars}
                        className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-3"
                    >
                        {recommendedTechs.map((tech) => (
                            <TechCard key={tech.id} tech={tech} />
                        ))}
                    </motion.div>
                </div>
            )}

            {/* All Technologies */}
            <div className="space-y-4">
                {!search && (
                    <p className="text-sm font-semibold text-base-500 dark:text-dark-base-500 uppercase tracking-widest">
                        {t("onboarding.tech_all")}
                    </p>
                )}
                <motion.div
                    variants={containerVars}
                    className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-3"
                >
                    {filteredAll.map((tech) => (
                        <TechCard key={tech.id} tech={tech} />
                    ))}
                </motion.div>
            </div>
        </motion.div>
    );
}
