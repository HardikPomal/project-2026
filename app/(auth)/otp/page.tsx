"use client";

import Link from "next/link";
import { useState, useEffect, FormEvent, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useLanguage } from "@/components/providers/LanguageProvider";
import OtpInput from "@/components/ui/OtpInput";
import Button from "@/components/ui/Button";
import { PLogo } from "@/public/assets/logo/primary/PLogo";
import { verifyOtp, resendOtp } from "@/actions/auth";

const RESEND_COOLDOWN = 60; // seconds

function OtpForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { t } = useLanguage();
    const [otp, setOtp] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [countdown, setCountdown] = useState(RESEND_COOLDOWN);
    const [canResend, setCanResend] = useState(false);
    const [error, setError] = useState<string | null>(null);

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

        setError(null);
        setIsLoading(true);

        try {
            const email = sessionStorage.getItem("auth_email");
            const type = (searchParams.get("type") as "REGISTER" | "RESET") || "REGISTER";

            if (!email) {
                setError("Email not found. Please start over.");
                setIsLoading(false);
                return;
            }

            const result = await verifyOtp({ email, code: otp, type });

            if (result?.error) {
                setError(result.error);
                setIsLoading(false);
            } else {
                if (type === "REGISTER") {
                    router.push("/onboarding");
                } else {
                    router.push("/reset-password");
                }
            }
        } catch (err) {
            setError("An error occurred verifying your code");
            setIsLoading(false);
        }
    }

    async function handleResend() {
        if (!canResend) return;

        setError(null);
        try {
            const email = sessionStorage.getItem("auth_email");
            const type = (searchParams.get("type") as "REGISTER" | "RESET") || "REGISTER";

            if (!email) {
                setError("Email not found. Please start over.");
                return;
            }

            const result = await resendOtp(email, type);

            if (result?.error) {
                setError(result.error);
            } else {
                setCountdown(RESEND_COOLDOWN);
                setCanResend(false);
                setOtp("");
            }
        } catch (err) {
            setError("Failed to resend code");
        }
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
                {error && (
                    <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm rounded-md mb-2">
                        {error}
                    </div>
                )}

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

export default function OtpPage() {
    return (
        <Suspense
            fallback={<div className="flex h-full items-center justify-center">Loading...</div>}
        >
            <OtpForm />
        </Suspense>
    );
}
