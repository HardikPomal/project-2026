import { ComponentProps, forwardRef } from "react";
import SolarIcon from "./SolarIcon";

interface InputProps extends ComponentProps<"input"> {
  icon?: string;
  wrapperClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, icon, wrapperClassName, ...props }, ref) => {
    return (
      <div className={`relative ${wrapperClassName || ""}`}>
        <input
          ref={ref}
          className={`
            block w-full rounded-lg
            bg-primary-50 dark:bg-dark-primary-50
            border-0 ring-1 ring-inset 
            ring-primary-200 dark:ring-dark-primary-200
            hover:ring-primary-700 dark:hover:ring-dark-primary-700
            py-3 ${icon ? "pl-10" : "pl-4"} pr-4
            placeholder:text-base-700 dark:placeholder:text-dark-base-700
            focus:ring-2 focus:ring-primary-500 dark:focus:ring-dark-primary-500
            focus:bg-base-50 dark:focus:bg-dark-base-50
            transition-all duration-200 ease-in-out
            shadow-sm
            text-base-900 dark:text-dark-base-900
            ${className || ""}
          `}
          {...props}
        />
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-400 dark:text-dark-base-600">
            <SolarIcon icon={icon} size={20} />
          </div>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
