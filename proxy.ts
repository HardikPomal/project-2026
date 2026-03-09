import { auth } from "@/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const proxy = auth((req: any) => {
    const isLoggedIn = !!req.auth;
    const isAuthRoute =
        req.nextUrl.pathname.startsWith("/login") ||
        req.nextUrl.pathname.startsWith("/register") ||
        req.nextUrl.pathname.startsWith("/forgot-password") ||
        req.nextUrl.pathname.startsWith("/reset-password") ||
        req.nextUrl.pathname.startsWith("/otp");

    const isProtectedRoute =
        req.nextUrl.pathname.startsWith("/dashboard") ||
        req.nextUrl.pathname.startsWith("/onboarding");

    if (isAuthRoute && isLoggedIn) {
        const onboardingComplete = req.auth?.user?.onboardingComplete;
        if (onboardingComplete) {
            return Response.redirect(new URL("/dashboard", req.nextUrl));
        }
        return Response.redirect(new URL("/onboarding", req.nextUrl));
    }

    if (isProtectedRoute && !isLoggedIn) {
        return Response.redirect(new URL("/login", req.nextUrl));
    }

    if (isProtectedRoute && isLoggedIn) {
        const onboardingComplete = req.auth?.user?.onboardingComplete;
        const isOnboardingRoute = req.nextUrl.pathname.startsWith("/onboarding");

        // Enforce onboarding
        if (!onboardingComplete && !isOnboardingRoute) {
            return Response.redirect(new URL("/onboarding", req.nextUrl));
        }

        // Prevent re-doing onboarding
        if (onboardingComplete && isOnboardingRoute) {
            return Response.redirect(new URL("/dashboard", req.nextUrl));
        }
    }

    return NextResponse.next();
}) as any;

// Optionally, don't invoke Middleware on some paths
export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico|assets).*)"],
};
