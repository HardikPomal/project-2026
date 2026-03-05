"use client";

import Link from "next/link";
import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/LanguageProvider";
import OtpInput from "@/components/ui/OtpInput";
import Button from "@/components/ui/Button";
import { PLogo } from "@/public/assets/logo/primary/PLogo";

const RESEND_COOLDOWN = 60; // seconds

export default function OtpPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [otp, setOtp] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [countdown, setCountdown] = useState(RESEND_COOLDOWN);
    const [canResend, setCanResend] = useState(false);

    // Countdown timer
    useEffect(() => {
        if (countdown <= 0) {
            setCanResend(true);
            return;
        }
        const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
        return () => clearTimeout(timer);
    }, [countdown]);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (otp.length < 6) return;
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        router.push("/reset-password");
    }

    function handleResend() {
        if (!canResend) return;
        setCountdown(RESEND_COOLDOWN);
        setCanResend(false);
        setOtp("");
    }

    return (
        <>
            {/* Logo */}
            <div className="flex items-center gap-2 mb-8">
                <PLogo className="h-7 w-auto text-base-950 dark:text-dark-base-950" />
            </div>

            {/* Heading */}
            <h2 className="text-base-950 dark:text-dark-base-950 mb-2">{t("otp.title")}</h2>
            <p className="text-base-500 dark:text-dark-base-500 mb-8">{t("otp.subtitle")}</p>

            {/* Form */}
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                {/* OTP hint */}
                <p className="body-xs-text text-center text-base-400 dark:text-dark-base-400">
                    {t("otp.typeCode")}
                </p>

                {/* OTP Input boxes */}
                <OtpInput value={otp} onChange={setOtp} length={6} />

                {/* Submit */}
                <Button
                    type="submit"
                    disabled={isLoading || otp.length < 6}
                    isLoading={isLoading}
                    rightIcon={!isLoading ? "solar:check-circle-linear" : undefined}
                    className="w-full"
                >
                    {isLoading ? t("otp.verifying") : t("otp.verify")}
                </Button>
            </form>

            {/* Resend */}
            <p className="body-text text-center text-base-500 dark:text-dark-base-500 mt-6">
                {t("otp.didNotReceive")}{" "}
                {canResend ? (
                    <button
                        type="button"
                        onClick={handleResend}
                        className="text-primary-600 dark:text-dark-primary-500 hover:underline transition-colors cursor-pointer"
                    >
                        {t("otp.resendCode")}
                    </button>
                ) : (
                    <span className="text-base-400 dark:text-dark-base-400">
                        {t("otp.resendIn")} {countdown}s
                    </span>
                )}
            </p>
        </>
    );
}
