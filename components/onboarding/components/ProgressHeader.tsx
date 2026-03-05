import { motion } from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";
import IconButton from "@/components/ui/IconButton";

interface ProgressHeaderProps {
    currentStep: number;
    totalSteps: number;
    onBack: () => void;
}

export function ProgressHeader({ currentStep, totalSteps, onBack }: ProgressHeaderProps) {
    const { t } = useLanguage();
    const percentage = Math.round((currentStep / totalSteps) * 100);
    const phaseKey = `onboarding.phase${currentStep}` as const;

    return (
        <div className="w-full mb-6 lg:mb-12 space-y-4">
            <div className="flex justify-between items-center">
                {/* Left Side: Level & Phase */}
                <div className="flex items-center gap-3">
                    <IconButton
                        icon="solar:arrow-left-outline"
                        onClick={onBack}
                        disabled={currentStep === 1}
                        variant="outline"
                        className={` ${currentStep === 1 ? "opacity-50" : ""}`}
                        title={currentStep === 1 ? "" : "Go Back"}
                    />
                    <div className="flex flex-col">
                        <p className="text-base-500 dark:text-dark-base-500">
                            {t("onboarding.level")} {currentStep}:
                        </p>
                        <h6 className="text-base-950 dark:text-dark-base-950">{t(phaseKey)}</h6>
                    </div>
                </div>

                {/* Right Side: Progress Indicator */}
                <div className="flex flex-col items-end">
                    <span className="text-base-950 dark:text-dark-base-950">
                        {percentage}% Complete
                    </span>
                </div>
            </div>

            {/* Progress Track */}
            <div className="h-2 w-full bg-base-200 dark:bg-dark-base-200 rounded-full overflow-hidden relative">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ ease: "easeInOut", duration: 0.5 }}
                    className="absolute top-0 left-0 h-full bg-primary-500 rounded-full"
                />
            </div>
        </div>
    );
}
