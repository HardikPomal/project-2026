import { PlatformHeader } from "@/components/roadmap/PlatformHeader";
import { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <div className="relative min-h-screen bg-base-50 dark:bg-dark-base-50 selection:bg-primary-500/30">
            <PlatformHeader />
            <main className="w-full h-full pt-20">{children}</main>
        </div>
    );
}
