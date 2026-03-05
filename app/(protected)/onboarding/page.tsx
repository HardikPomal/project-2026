"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProgressHeader } from "@/components/onboarding/components/ProgressHeader";
import { StepOneIdentity } from "@/components/onboarding/steps/StepOneIdentity";
import { StepTwoExperience } from "@/components/onboarding/steps/StepTwoExperience";
import { StepThreeTime } from "@/components/onboarding/steps/StepThreeTime";
import { StepFourStyle } from "@/components/onboarding/steps/StepFourStyle";
import { StepFiveTech } from "@/components/onboarding/steps/StepFiveTech";
import { StepSixCompletion } from "@/components/onboarding/StepSixCompletion";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAudio } from "@/hooks/useAudio";
import SolarIcon from "@/components/ui/SolarIcon";

// Step 5 (tech selection) is skipped for complete beginners
const SKIP_TECH_STEP_FOR = ["none"]; // matches exp_none

export default function OnboardingPage() {
    const { t } = useLanguage();
    const { playSound } = useAudio();

    const [currentStep, setCurrentStep] = useState(1);
    const [xp, setXp] = useState(0);

    // User Data State
    const [identity, setIdentity] = useState<string | null>(null);
    const [experience, setExperience] = useState<string | null>(null);
    const [time, setTime] = useState<string | null>(null);
    const [style, setStyle] = useState<string[]>([]);
    const [techs, setTechs] = useState<string[]>([]);

    // Step 5 is conditionally skipped for beginners
    const skipTechStep = SKIP_TECH_STEP_FOR.includes(experience ?? "");
    const totalSteps = skipTechStep ? 5 : 6;

    // Step 6 hides the progress header and continue button (self-managed)
    const isStep6Active = currentStep === 6 || (skipTechStep && currentStep === 5);

    const handleNext = () => {
        if (currentStep === 4 && skipTechStep) {
            // Jump directly to step 6 logic (render as step 5 visually)
            playSound("success");
            setTimeout(() => playSound("levelUp"), 500);
            setXp((prev) => prev + 25);
            setCurrentStep(6); // Use 6 internally to trigger StepSixCompletion
            return;
        }

        if (currentStep < 5) {
            playSound("success");
            setXp((prev) => prev + 25);
            setCurrentStep((prev) => prev + 1);
        } else if (currentStep === 5) {
            // Step 5 -> Step 6
            playSound("success");
            setTimeout(() => playSound("levelUp"), 500);
            setXp((prev) => prev + 25);
            setCurrentStep(6);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            playSound("click");
            setXp((prev) => Math.max(0, prev - 25));
            // If going back from step 6 and tech was skipped, jump back to step 4
            if (currentStep === 6 && skipTechStep) {
                setCurrentStep(4);
            } else {
                setCurrentStep((prev) => prev - 1);
            }
        }
    };

    // State selection handlers
    const handleSelectIdentity = (val: string) => {
        playSound("click");
        setIdentity(val);
    };

    const handleSelectExperience = (val: string) => {
        playSound("click");
        setExperience(val);
    };

    const handleSelectTime = (val: string) => {
        playSound("click");
        setTime(val);
    };

    const handleSelectStyle = (val: string[]) => {
        playSound("click");
        setStyle(val);
    };

    const handleSelectTechs = (val: string[]) => {
        setTechs(val);
    };

    const renderContinueButton = (isVisible: boolean) => {
        if (!isVisible) return null;
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 lg:mt-12 w-full flex justify-end"
            >
                <Button onClick={handleNext} className="w-full sm:w-auto">
                    {t("onboarding.continue")}
                    <SolarIcon icon="solar:arrow-right-outline" size={20} />
                </Button>
            </motion.div>
        );
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="w-full">
                        <StepOneIdentity
                            onSelect={handleSelectIdentity}
                            selectedIdentity={identity}
                        />
                        {renderContinueButton(identity !== null)}
                    </div>
                );
            case 2:
                return (
                    <div className="w-full">
                        <StepTwoExperience
                            onSelect={handleSelectExperience}
                            selectedExperience={experience}
                        />
                        {renderContinueButton(experience !== null)}
                    </div>
                );
            case 3:
                return (
                    <div className="w-full">
                        <StepThreeTime onSelect={handleSelectTime} selectedTime={time} />
                        {renderContinueButton(time !== null)}
                    </div>
                );
            case 4:
                return (
                    <div className="w-full">
                        <StepFourStyle onSelect={handleSelectStyle} selectedStyles={style} />
                        {renderContinueButton(style.length > 0)}
                    </div>
                );
            case 5:
                // Tech selection (only shown for non-beginners)
                return (
                    <div className="w-full">
                        <StepFiveTech
                            onSelect={handleSelectTechs}
                            selectedTechs={techs}
                            identity={identity}
                        />
                        {/* Tech step can proceed with 0 selections or with selections */}
                        {renderContinueButton(true)}
                    </div>
                );
            case 6:
                // Full-screen completion — parent handles navigation to /dashboard
                return (
                    <StepSixCompletion
                        identity={identity}
                        experience={experience}
                        time={time}
                        style={style}
                    />
                );
            default:
                return null;
        }
    };

    // Step 6 renders full-page — hide the layout wrapper
    if (isStep6Active) {
        return <div className="container">{renderStep()}</div>;
    }

    return (
        <>
            <div className="container">
                <div className="w-full h-full flex flex-col pt-4 md:pt-8">
                    <ProgressHeader
                        currentStep={currentStep}
                        totalSteps={totalSteps}
                        onBack={handleBack}
                    />

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="w-full py-4 pb-24"
                        >
                            {renderStep()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </>
    );
}
