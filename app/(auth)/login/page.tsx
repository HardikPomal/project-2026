"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/LanguageProvider";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { PLogo } from "@/public/assets/logo/primary/PLogo";
import { loginUser } from "@/actions/auth";

export default function LoginPage() {
    const router = useRouter();
    const { t } = useLanguage();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            const formData = new FormData(event.currentTarget);
            const result = await loginUser(formData);

            if (result?.error) {
                setError(result.error);
                setIsLoading(false);
            } else {
                router.push("/dashboard");
            }
        } catch (err) {
            setError(t("login.errorGeneral") || "An error occurred");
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
            <h2 className="text-base-950 dark:text-dark-base-950 mb-2">{t("login.welcome")}</h2>
            <p className="text-base-500 dark:text-dark-base-500 mb-6">{t("login.subtitle")}</p>

            {error && (
                <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm rounded-md">
                    {error}
                </div>
            )}

            {/* Form */}
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                {/* Email */}
                <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    icon="solar:letter-linear"
                    label={t("login.emailLabel")}
                    placeholder={t("login.emailPlaceholder")}
                />

                {/* Password */}
                <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    icon="solar:lock-password-linear"
                    rightIcon={showPassword ? "solar:eye-closed-linear" : "solar:eye-linear"}
                    onRightIconClick={() => setShowPassword(!showPassword)}
                    label={t("login.passwordLabel")}
                    labelRight={
                        <Link
                            href="/forgot-password"
                            className="body-xs-text text-primary-600 dark:text-dark-primary-500 hover:underline transition-colors"
                        >
                            {t("login.forgotPassword")}
                        </Link>
                    }
                    placeholder={t("login.passwordPlaceholder")}
                />

                {/* Submit */}
                <Button
                    type="submit"
                    disabled={isLoading}
                    isLoading={isLoading}
                    rightIcon={!isLoading ? "solar:arrow-right-linear" : undefined}
                    className="w-full mt-1"
                >
                    {isLoading ? t("login.signingIn") : t("login.signIn")}
                </Button>
            </form>

            {/* Footer link */}
            <p className="body-text text-center text-base-500 dark:text-dark-base-500 mt-6">
                {t("login.newPlatform")}{" "}
                <Link
                    href="/register"
                    className="text-primary-600 dark:text-dark-primary-500 hover:underline transition-colors"
                >
                    {t("login.createAccount")}
                </Link>
            </p>
        </>
    );
}
