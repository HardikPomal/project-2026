"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import IconButton from "./IconButton";

export function ThemeToggle({ className }: { className?: string }) {
    const { setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className={`w-10 h-10 ${className}`} />; // Placeholder
    }

    return (
        <IconButton
            onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
            className={className}
            aria-label="Toggle theme"
            icon={resolvedTheme === "dark" ? "solar:sun-linear" : "solar:moon-linear"}
            variant="outline"
        />
    );
}
