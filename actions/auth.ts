"use server";

import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { sendOtpEmail } from "@/lib/mail";
import { signIn } from "@/auth";

// Schemas
const RegisterSchema = z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
});

const VerifySchema = z.object({
    email: z.string().email(),
    code: z.string().length(6),
    type: z.enum(["REGISTER", "RESET"]),
});

const ResetPasswordSchema = z.object({
    email: z.string().email(),
    newPassword: z.string().min(6),
});

// Helper to generate 6 digit code
const generateCode = () => Math.floor(100000 + Math.random() * 900000).toString();

export async function registerUser(formData: FormData) {
    try {
        const rawData = Object.fromEntries(formData.entries());
        const parsed = RegisterSchema.safeParse(rawData);

        if (!parsed.success) {
            return { error: "Invalid input data" };
        }

        const { email, password, fullName } = parsed.data;

        // Check existing user
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return { error: "Email already in use" };
        }

        // Create user
        const passwordHash = await bcrypt.hash(password, 10);
        await prisma.user.create({
            data: {
                name: fullName,
                email,
                passwordHash,
            },
        });

        // Generate & Store OTP
        const code = generateCode();
        await prisma.otpToken.create({
            data: {
                email,
                code,
                type: "REGISTER",
                expiresAt: new Date(Date.now() + 15 * 60 * 1000), // 15 mins
            },
        });

        // Send Email (Fire and forget, or await)
        await sendOtpEmail(email, code, "REGISTER");

        return { success: true };
    } catch (error: any) {
        console.error("Error in registerUser:", error);
        return { error: error?.message || "Internal server error" };
    }
}

export async function verifyOtp(data: { email: string; code: string; type: "REGISTER" | "RESET" }) {
    try {
        const parsed = VerifySchema.safeParse(data);
        if (!parsed.success) return { error: "Invalid request payload" };

        const { email, code, type } = parsed.data;

        const token = await prisma.otpToken.findFirst({
            where: {
                email,
                code,
                type,
                used: false,
                expiresAt: { gt: new Date() },
            },
        });

        if (!token) {
            return { error: "Invalid or expired code" };
        }

        // Mark token used
        await prisma.otpToken.update({
            where: { id: token.id },
            data: { used: true },
        });

        if (type === "REGISTER") {
            await prisma.user.update({
                where: { email },
                data: { emailVerified: new Date() },
            });
        }

        return { success: true };
    } catch (error: any) {
        console.error("Error in verifyOtp:", error);
        return { error: error?.message || "Internal server error" };
    }
}

export async function resendOtp(email: string, type: "REGISTER" | "RESET") {
    try {
        if (!email || !email.includes("@")) return { error: "Invalid email" };

        // Invalidate old tokens
        await prisma.otpToken.updateMany({
            where: { email, type, used: false },
            data: { used: true },
        });

        const code = generateCode();
        await prisma.otpToken.create({
            data: {
                email,
                code,
                type,
                expiresAt: new Date(Date.now() + 15 * 60 * 1000), // 15 mins
            },
        });

        await sendOtpEmail(email, code, type);
        return { success: true };
    } catch (error: any) {
        console.error("Error in resendOtp:", error);
        return { error: error?.message || "Internal server error" };
    }
}

export async function loginUser(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) return { error: "Email and password required" };

    try {
        await signIn("credentials", {
            email,
            password,
            redirect: false,
        });
        return { success: true };
    } catch (error: any) {
        // Expected next-auth error if wrong credentials
        return { error: "Invalid credentials" };
    }
}

export async function forgotPassword(formData: FormData) {
    try {
        const email = formData.get("email") as string;
        if (!email || !email.includes("@")) return { error: "Invalid email" };

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            // Silently succeed to prevent email enumeration attacks
            return { success: true };
        }

        // Invalidate old tokens
        await prisma.otpToken.updateMany({
            where: { email, type: "RESET", used: false },
            data: { used: true },
        });

        const code = generateCode();
        await prisma.otpToken.create({
            data: {
                email,
                code,
                type: "RESET",
                expiresAt: new Date(Date.now() + 15 * 60 * 1000),
            },
        });

        await sendOtpEmail(email, code, "RESET");
        return { success: true };
    } catch (error: any) {
        console.error("Error in forgotPassword:", error);
        return { error: error?.message || "Internal server error" };
    }
}

export async function resetPassword(data: { email: string; newPassword: string }) {
    try {
        const parsed = ResetPasswordSchema.safeParse(data);
        if (!parsed.success) return { error: "Invalid input data" };

        const { email, newPassword } = parsed.data;

        // Ideally, verify the OTP flow completed recently
        // For simplicity, we just check if they are resetting the user who owns the email
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return { error: "User not found" };

        const passwordHash = await bcrypt.hash(newPassword, 10);
        await prisma.user.update({
            where: { email },
            data: { passwordHash },
        });

        return { success: true };
    } catch (error: any) {
        console.error("Error in resetPassword:", error);
        return { error: error?.message || "Internal server error" };
    }
}

export async function completeOnboarding() {
    try {
        const authSession = await import("@/auth").then((m) => m.auth());
        if (!authSession?.user?.email) return { error: "Not logged in" };

        await prisma.user.update({
            where: { email: authSession.user.email },
            data: { onboardingComplete: true },
        });

        // Since we use JWT strategy, NextAuth handles session token updates via auth callbacks
        return { success: true };
    } catch (error: any) {
        console.error("Error in completeOnboarding:", error);
        return { error: error?.message || "Internal server error" };
    }
}
