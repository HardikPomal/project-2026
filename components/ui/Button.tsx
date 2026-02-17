import Link from "next/link";
import { ComponentProps, ElementType } from "react";
import SolarIcon from "./SolarIcon";

type ButtonBaseProps = {
  children: React.ReactNode;
  icon?: string;
  className?: string;
  isLoading?: boolean;
};

// If href is provided, it behaves like a Link
type LinkButtonProps = ButtonBaseProps &
  ComponentProps<typeof Link> & {
    href: string;
    disabled?: never;
    type?: never;
  };

// If href is NOT provided, it behaves like a button
type ActionButtonProps = ButtonBaseProps &
  ComponentProps<"button"> & { href?: never };

type ButtonProps = LinkButtonProps | ActionButtonProps;

export default function Button({
  className,
  children,
  icon,
  isLoading,
  ...props
}: ButtonProps) {
  const baseStyles = `inline-flex items-center justify-center gap-3 rounded-2xl px-4 py-3 shadow-sm hover:shadow-xl hover:shadow-primary-500/20 dark:hover:shadow-dark-primary-500/20 transition-all duration-300 cubic-bezier(0.175, 0.885, 0.32, 1.275) hover:scale-[1.05] active:scale-95 bg-primary-500 dark:bg-dark-primary-500 text-base-950 dark:text-dark-base-950 border-2 border-transparent hover:bg-primary-400 dark:hover:bg-dark-primary-400 backdrop-blur-sm disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none hover:cursor-pointer`;

  const iconName = isLoading
    ? "solar:refresh-circle-linear"
    : icon || "solar:login-3-bold";

  if (props.href) {
    const { href, ...linkProps } = props as LinkButtonProps;
    return (
      <Link
        href={href}
        className={`${baseStyles} ${className || ""}`}
        {...linkProps}
      >
        <SolarIcon
          icon={iconName}
          size={20}
          className={`opacity-80 ${isLoading ? "animate-spin" : ""}`}
        />
        {children}
      </Link>
    );
  }

  return (
    <button
      className={`${baseStyles} ${className || ""}`}
      {...(props as ActionButtonProps)}
    >
      <SolarIcon
        icon={iconName}
        size={20}
        className={`opacity-80 ${isLoading ? "animate-spin" : ""}`}
      />
      {children}
    </button>
  );
}
