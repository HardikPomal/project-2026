import Link from "next/link";
import { ComponentProps } from "react";
import SolarIcon from "./SolarIcon";

type IconButtonBaseProps = {
    icon: string;
    className?: string;
    isLoading?: boolean;
    size?: number;
    variant?: "primary" | "secondary" | "outline" | "ghost";
};

// If href is provided, it behaves like a Link
type LinkIconButtonProps = IconButtonBaseProps &
    ComponentProps<typeof Link> & {
        href: string;
        disabled?: never;
        type?: never;
    };

// If href is NOT provided, it behaves like a button
type ActionIconButtonProps = IconButtonBaseProps & ComponentProps<"button"> & { href?: never };

type IconButtonProps = LinkIconButtonProps | ActionIconButtonProps;

export default function IconButton({
    className = "",
    icon,
    isLoading,
    size = 20,
    variant = "ghost",
    ...props
}: IconButtonProps) {
    const variantStyles = {
        primary:
            "bg-primary-500 hover:bg-primary-600 text-base-50 shadow-sm hover:shadow-primary-500/20 hover:cursor-pointer",
        secondary:
            "bg-secondary-500 hover:bg-secondary-600 text-base-50 shadow-sm hover:shadow-secondary-500/20 hover:cursor-pointer",
        outline:
            "outline outline-base-950 dark:outline-dark-base-950 hover:bg-base-200 dark:hover:bg-dark-base-200 text-base-950 dark:text-dark-base-950 hover:cursor-pointer disabled:hover:bg-base-50 dark:disabled:hover:bg-dark-base-50",
        ghost: "hover:bg-base-200 dark:hover:bg-dark-base-200 text-base-950 dark:text-dark-base-950 outline outline-transparent hover:outline-base-200 dark:hover:outline-dark-base-200 hover:cursor-pointer",
    };

    const baseStyles = `inline-flex items-center justify-center rounded-full p-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]}`;

    const iconName = isLoading ? "solar:refresh-outline" : icon;

    if (props.href) {
        const { href, ...linkProps } = props as LinkIconButtonProps;
        return (
            <Link href={href} className={`${baseStyles} ${className}`} {...linkProps}>
                <SolarIcon
                    icon={iconName}
                    size={size}
                    className={`${isLoading ? "animate-spin" : ""}`}
                />
            </Link>
        );
    }

    return (
        <button className={`${baseStyles} ${className}`} {...(props as ActionIconButtonProps)}>
            <SolarIcon
                icon={iconName}
                size={size}
                className={`${isLoading ? "animate-spin" : ""}`}
            />
        </button>
    );
}
