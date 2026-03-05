import { ComponentProps, forwardRef } from "react";
import SolarIcon from "./SolarIcon";

interface InputProps extends ComponentProps<"input"> {
    icon?: string;
    rightIcon?: string;
    onRightIconClick?: () => void;
    label?: string;
    labelRight?: React.ReactNode;
    wrapperClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    (
        {
            className,
            icon,
            rightIcon,
            onRightIconClick,
            wrapperClassName,
            label,
            labelRight,
            ...props
        },
        ref
    ) => {
        return (
            <div className={wrapperClassName}>
                {(label || labelRight) && (
                    <div className="flex items-center justify-between mb-2">
                        {label && (
                            <label
                                htmlFor={props.id}
                                className="block p-text text-base-950 dark:text-dark-base-950"
                            >
                                {label}
                            </label>
                        )}
                        {labelRight && labelRight}
                    </div>
                )}
                <div className={`relative mt-1`}>
                    <input
                        ref={ref}
                        className={`block w-full rounded-xl bg-base-100 dark:bg-dark-base-100 border-0 ring-1 ring-inset ring-base-300 dark:ring-dark-base-300 hover:ring-primary-700 dark:hover:ring-dark-primary-700 py-3 ${icon ? "pl-10" : "pl-4"} ${rightIcon ? "pr-10" : "pr-4"} placeholder:text-base-700 focus-visible:outline-none dark:placeholder:text-dark-base-700 focus:ring-1 focus:ring-primary-500 dark:focus:ring-dark-primary-500 focus:bg-base-50 dark:focus:bg-dark-base-50 transition-all duration-200 ease-in-out body-text text-base-950 dark:text-dark-base-950 max-h-11 ${className || ""}`}
                        {...props}
                    />
                    {icon && (
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-700 dark:text-dark-base-700">
                            <SolarIcon icon={icon} size={20} />
                        </div>
                    )}
                    {rightIcon && (
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                            {onRightIconClick ? (
                                <button
                                    type="button"
                                    onClick={onRightIconClick}
                                    className="cursor-pointer text-base-700 dark:text-dark-base-700 hover:text-base-600 dark:hover:text-dark-base-600 focus:outline-none focus:text-base-700 dark:focus:text-dark-base-700 transition-colors"
                                >
                                    <SolarIcon icon={rightIcon} size={20} />
                                </button>
                            ) : (
                                <div className="pointer-events-none text-base-700 dark:text-dark-base-700">
                                    <SolarIcon icon={rightIcon} size={20} />
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        );
    }
);

Input.displayName = "Input";

export default Input;
