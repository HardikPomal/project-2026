import Link from "next/link";
import Button from "@/components/ui/Button"; // Reusing our themed button
import SolarIcon from "@/components/ui/SolarIcon";

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-8 bg-base-50 dark:bg-dark-base-50 text-center">
            <div className="text-primary-500/10 dark:text-dark-primary-500/10 select-none flex items-center justify-center">
                <SolarIcon icon="solar:sad-square-bold-duotone" size={200} />
            </div>
            <div className="relative -mt-24 backdrop-blur-sm p-8 rounded-xl bg-base-100/30 dark:bg-dark-base-100/30 border border-base-200/50 dark:border-dark-base-200/50 shadow-xl">
                <h2 className="text-base-950 dark:text-dark-base-950 mb-4">Page not found</h2>
                <p className="text-base-600 dark:text-dark-base-600 mb-8 max-w-md mx-auto">
                    Sorry, we couldn't find the page you're looking for. It might have been moved or
                    doesn't exist.
                </p>
                <Button href="/" icon="solar:home-angle-bold">
                    Return Home
                </Button>
            </div>
        </div>
    );
}
