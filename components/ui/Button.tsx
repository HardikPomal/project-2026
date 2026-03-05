import Link from "next/link";
import { ComponentProps } from "react";
import SolarIcon from "./SolarIcon";

type ButtonBaseProps = {
    children: React.ReactNode;
    icon?: string;
    rightIcon?: string;
    className?: string;
    isLoading?: boolean;
    variant?: "primary" | "secondary" | "outline" | "ghost";
};

// If href is provided, it behaves like a Link
type LinkButtonProps = ButtonBaseProps &
    ComponentProps<typeof Link> & {
        href: string;
        disabled?: never;
        type?: never;
    };

// If href is NOT provided, it behaves like a button
type ActionButtonProps = ButtonBaseProps & ComponentProps<"button"> & { href?: never };

type ButtonProps = LinkButtonProps | ActionButtonProps;

export default function Button({
    className,
    children,
    icon,
    rightIcon,
    isLoading,
    variant = "primary",
    ...props
}: ButtonProps) {
    const variantStyles = {
        primary:
            "bg-primary-500 dark:bg-dark-primary-500 text-base-950 dark:text-dark-base-50 border-transparent hover:bg-primary-400 dark:hover:bg-dark-primary-400 shadow-sm hover:shadow-xl hover:shadow-primary-500/20 dark:hover:shadow-dark-primary-500/20",
        secondary:
            "bg-secondary-500 hover:bg-secondary-600 text-base-50 shadow-sm hover:shadow-secondary-500/20 border-transparent",
        outline:
            "outline outline-base-950 dark:outline-dark-base-950 hover:bg-base-200 dark:hover:bg-dark-base-200 text-base-950 dark:text-dark-base-950 bg-transparent",
        ghost: "hover:bg-base-200 dark:hover:bg-dark-base-200 text-base-950 dark:text-dark-base-950 outline outline-transparent hover:outline-base-200 dark:hover:outline-dark-base-200",
    };

    const baseStyles = `p-text inline-flex items-center justify-center gap-3 rounded-2xl px-4 py-3 transition-all duration-300 cubic-bezier(0.175, 0.885, 0.32, 1.275) hover:scale-[1.05] active:scale-95 hover:cursor-pointer backdrop-blur-sm disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none ${variantStyles[variant]}`;

    const iconName = isLoading ? "solar:refresh-outline" : icon;

    const content = (
        <>
            {iconName && (
                <SolarIcon
                    icon={iconName}
                    size={20}
                    className={`opacity-80 ${isLoading ? "animate-spin" : ""}`}
                />
            )}
            {children}
            {rightIcon && <SolarIcon icon={rightIcon} size={20} className={`opacity-80`} />}
        </>
    );

    if (props.href) {
        const { href, ...linkProps } = props as LinkButtonProps;
        return (
            <Link href={href} className={`${baseStyles} ${className || ""}`} {...linkProps}>
                {content}
            </Link>
        );
    }

    return (
        <button className={`${baseStyles} ${className || ""}`} {...(props as ActionButtonProps)}>
            {content}
        </button>
    );
}
