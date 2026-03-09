"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/LanguageProvider";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { PLogo } from "@/public/assets/logo/primary/PLogo";
import { resetPassword } from "@/actions/auth";

export default function ResetPasswordPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [isLoading, setIsLoading] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const newPwd = (form.elements.namedItem("newPassword") as HTMLInputElement).value;
        const confirmPwd = (form.elements.namedItem("confirmPassword") as HTMLInputElement).value;

        if (newPwd !== confirmPwd) {
            setError(t("resetPassword.passwordMismatch"));
            return;
        }

        setError("");
        setIsLoading(true);

        try {
            const email = sessionStorage.getItem("auth_email");
            if (!email) {
                setError("Email not found. Please start the process again.");
                setIsLoading(false);
                return;
            }

            const result = await resetPassword({ email, newPassword: newPwd });

            if (result?.error) {
                setError(result.error);
                setIsLoading(false);
            } else {
                sessionStorage.removeItem("auth_email");
                router.push("/login");
            }
        } catch (err) {
            setError(t("resetPassword.errorGeneral") || "An error occurred");
            setIsLoading(false);
        }
    }

    return (
        <>
            {/* Logo */}
            <div className="flex items-center gap-2 mb-8">
                <PLogo className="h-7 w-auto text-base-950 dark:text-dark-base-950" />
            </div>

            {/* Heading */}
            <h2 className="text-base-950 dark:text-dark-base-950 mb-2">
                {t("resetPassword.title")}
            </h2>
            <p className="text-base-500 dark:text-dark-base-500 mb-8">
                {t("resetPassword.subtitle")}
            </p>

            {/* Form */}
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                {/* New Password */}
                <Input
                    id="newPassword"
                    name="newPassword"
                    type={showNew ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    icon="solar:lock-password-linear"
                    rightIcon={showNew ? "solar:eye-closed-linear" : "solar:eye-linear"}
                    onRightIconClick={() => setShowNew(!showNew)}
                    label={t("resetPassword.newPasswordLabel")}
                    placeholder={t("resetPassword.newPasswordPlaceholder")}
                />

                {/* Confirm Password */}
                <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    icon="solar:lock-password-linear"
                    rightIcon={showConfirm ? "solar:eye-closed-linear" : "solar:eye-linear"}
                    onRightIconClick={() => setShowConfirm(!showConfirm)}
                    label={t("resetPassword.confirmPasswordLabel")}
                    placeholder={t("resetPassword.confirmPasswordPlaceholder")}
                />

                {/* Mismatch error */}
                {error && (
                    <p className="body-xs-text text-red-500 dark:text-red-400 -mt-2">{error}</p>
                )}

                {/* Submit */}
                <Button
                    type="submit"
                    disabled={isLoading}
                    isLoading={isLoading}
                    rightIcon={!isLoading ? "solar:check-circle-linear" : undefined}
                    className="w-full mt-1"
                >
                    {isLoading ? t("resetPassword.resetting") : t("resetPassword.resetPassword")}
                </Button>
            </form>

            {/* Footer link */}
            <p className="body-text text-center text-base-500 dark:text-dark-base-500 mt-6">
                <Link
                    href="/login"
                    className="text-primary-600 dark:text-dark-primary-500 hover:underline transition-colors"
                >
                    {t("resetPassword.backToLogin")}
                </Link>
            </p>
        </>
    );
}
