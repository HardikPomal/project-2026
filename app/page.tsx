import { PIconLogo } from "@/public/assets/logo/icon/PIconLogo";
import Button from "@/components/ui/Button";
import { auth } from "@/auth";

export default async function Home() {
    const session = await auth();

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-base-50 dark:bg-dark-base-50">
            {/* 
        This is a simple centered layout.
        The layout background is explicitly set here to match theme mapping.
      */}
            <PIconLogo className="w-32 h-32 mb-12" />

            {session ? (
                <Button
                    href={(session.user as any).onboardingComplete ? "/dashboard" : "/onboarding"}
                >
                    {(session.user as any).onboardingComplete
                        ? "Go to Dashboard"
                        : "Complete Onboarding"}
                </Button>
            ) : (
                <Button href="/login">Login</Button>
            )}
        </main>
    );
}
