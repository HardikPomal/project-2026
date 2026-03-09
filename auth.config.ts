import type { NextAuthConfig } from "next-auth";

export const authConfig = {
    providers: [],
    pages: {
        signIn: "/login",
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isProtectedRoute =
                nextUrl.pathname.startsWith("/dashboard") ||
                nextUrl.pathname.startsWith("/onboarding");
            const isAuthRoute =
                nextUrl.pathname.startsWith("/login") ||
                nextUrl.pathname.startsWith("/register") ||
                nextUrl.pathname.startsWith("/forgot-password") ||
                nextUrl.pathname.startsWith("/otp") ||
                nextUrl.pathname.startsWith("/reset-password");

            if (isProtectedRoute) {
                if (isLoggedIn) return true;
                return false; // Redirect to /login
            } else if (isLoggedIn && isAuthRoute) {
                // Redirect logged-in users away from auth pages
                return Response.redirect(new URL("/dashboard", nextUrl));
            }
            return true;
        },
        async jwt({ token, user, trigger, session }) {
            // Add user fields to token on sign in
            if (user) {
                token.id = user.id;
                token.role = (user as any).role;
                token.onboardingComplete = (user as any).onboardingComplete;
            }
            // Allow updating onboarding status in session
            if (trigger === "update" && session?.onboardingComplete !== undefined) {
                token.onboardingComplete = session.onboardingComplete;
            }
            return token;
        },
        async session({ session, token }) {
            if (token.sub && session.user) {
                session.user.id = token.sub;
            }
            if (token.role && session.user) {
                (session.user as any).role = token.role;
            }
            if (typeof token.onboardingComplete === "boolean" && session.user) {
                (session.user as any).onboardingComplete = token.onboardingComplete;
            }
            return session;
        },
    },
} satisfies NextAuthConfig;
