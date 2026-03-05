import { Icon, IconProps } from "@iconify/react";

interface SolarIconProps extends IconProps {
    size?: number | string;
}

export default function SolarIcon({ icon, size = 24, className, ...props }: SolarIconProps) {
    // Pass the full icon string, e.g., "solar:home-smile-angle-bold"
    return (
        <Icon
            icon={icon}
            width={size}
            height={size}
            className={`inline-block align-middle ${className || ""}`}
            {...props}
        />
    );
}
