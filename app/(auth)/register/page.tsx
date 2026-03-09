"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/LanguageProvider";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { PLogo } from "@/public/assets/logo/primary/PLogo";
import { registerUser } from "@/actions/auth";

export default function RegisterPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);

        const form = event.currentTarget;
        const password = (form.elements.namedItem("password") as HTMLInputElement).value;
        const confirmPassword = (form.elements.namedItem("confirmPassword") as HTMLInputElement)
            .value;

        if (password !== confirmPassword) {
            setError(t("register.passwordMismatch") || "Passwords do not match");
            return;
        }

        setIsLoading(true);

        try {
            const formData = new FormData(form);
            const email = formData.get("email") as string;

            const result = await registerUser(formData);

            if (result?.error) {
                setError(result.error);
                setIsLoading(false);
            } else {
                sessionStorage.setItem("auth_email", email);
                router.push("/otp?type=register");
            }
        } catch (err) {
            setError(t("register.errorGeneral") || "An error occurred");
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
            <h2 className="text-base-950 dark:text-dark-base-950 mb-2">{t("register.title")}</h2>
            <p className="text-base-500 dark:text-dark-base-500 mb-6">{t("register.subtitle")}</p>

            {error && (
                <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm rounded-md">
                    {error}
                </div>
            )}

            {/* Form */}
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                {/* Full Name */}
                <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    icon="solar:user-linear"
                    label={t("register.fullNameLabel")}
                    placeholder={t("register.fullNamePlaceholder")}
                />

                {/* Email */}
                <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    icon="solar:letter-linear"
                    label={t("register.emailLabel")}
                    placeholder={t("register.emailPlaceholder")}
                />

                {/* Create Password */}
                <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    icon="solar:lock-password-linear"
                    rightIcon={showPassword ? "solar:eye-closed-linear" : "solar:eye-linear"}
                    onRightIconClick={() => setShowPassword(!showPassword)}
                    label={t("register.passwordLabel")}
                    placeholder={t("register.passwordPlaceholder")}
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
                    label={t("register.confirmPasswordLabel")}
                    placeholder={t("register.confirmPasswordPlaceholder")}
                />

                {/* Submit */}
                <Button
                    type="submit"
                    disabled={isLoading}
                    isLoading={isLoading}
                    rightIcon={!isLoading ? "solar:arrow-right-linear" : undefined}
                    className="w-full mt-1"
                >
                    {isLoading ? t("register.creatingAccount") : t("register.createAccount")}
                </Button>
            </form>

            {/* Footer link */}
            <p className="body-text text-center text-base-500 dark:text-dark-base-500 mt-6">
                {t("register.alreadyHere")}{" "}
                <Link
                    href="/login"
                    className="text-primary-600 dark:text-dark-primary-500 hover:underline transition-colors"
                >
                    {t("register.signIn")}
                </Link>
            </p>
        </>
    );
}
