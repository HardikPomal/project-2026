"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import SolarIcon from "@/components/ui/SolarIcon";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { LogoPrimary } from "@/public/assets/logo/LogoPrimary";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Redirect to the main application running on port 3001
    window.location.href = "http://localhost:3001/dashboard";
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8 bg-base-50 dark:bg-dark-base-50 transition-colors duration-500">
      <div className="w-full max-w-md space-y-8 p-10 bg-base-50 dark:bg-dark-base-50 border border-base-200 dark:border-dark-base-200 rounded-xl shadow-2xl backdrop-blur-xl transition-all duration-300">
        <div className="text-center group">
          <Link
            href="/"
            className="inline-block transition-transform duration-500 ease-out hover:scale-110"
          >
            <LogoPrimary
              className={`w-20 h-20 mx-auto transition-transform ${isLoading ? "animate-pulse" : ""}`}
            />
          </Link>
          <h2 className="mt-6 text-base-950 dark:text-dark-base-950">
            Continue Learning
          </h2>
          <p className="mt-2 text-base-500 dark:text-dark-base-500">
            Access your personal coding environment
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="email"
              className="block text-base-700 dark:text-dark-base-700 mb-2"
            >
              Email address
            </label>
            <div className="mt-1">
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                icon="solar:letter-linear"
                placeholder="developer@example.com"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-base-700 dark:text-dark-base-700 mb-2"
            >
              Password
            </label>
            <div className="mt-1">
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                icon="solar:lock-password-linear"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <Button
              type="submit"
              disabled={isLoading}
              isLoading={isLoading}
              className="w-full"
            >
              {isLoading ? "Processing..." : "Sign in"}
            </Button>
          </div>
        </form>

        <p className="text-center text-base-500 dark:text-dark-base-500">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-base-900 hover:text-primary-600 dark:text-dark-base-900 dark:hover:text-dark-primary-600 transition-colors"
          >
            <SolarIcon icon="solar:arrow-left-linear" size={16} />
            Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
}
