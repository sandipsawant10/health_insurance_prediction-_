import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  suffix?: string;
  error?: string;
  isValid?: boolean;
  required?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, suffix, error, isValid, required, ...props }, ref) => {
    return (
      <div className="relative flex flex-col">
        <div className="relative flex items-center">
          <input
            type={type}
            className={cn(
              "flex h-11 w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0",
              error
                ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200 focus-visible:shadow-lg focus-visible:shadow-red-100"
                : isValid
                  ? "border-green-500 focus-visible:border-green-500 focus-visible:ring-green-200 focus-visible:shadow-lg focus-visible:shadow-green-100"
                  : "border-gray-200 focus-visible:border-blue-400 focus-visible:ring-blue-400 focus-visible:shadow-lg focus-visible:shadow-blue-100",
              "disabled:cursor-not-allowed disabled:opacity-60",
              suffix ? "pr-10" : "",
              className,
            )}
            ref={ref}
            required={required}
            aria-required={required}
            aria-invalid={!!error}
            aria-describedby={error ? `${props.id}-error` : undefined}
            {...props}
          />
          {suffix && (
            <span className="absolute right-3 text-sm text-gray-500 font-medium pointer-events-none">
              {suffix}
            </span>
          )}
        </div>
        {error && (
          <p
            className="mt-1.5 text-xs font-medium text-red-600"
            id={`${props.id}-error`}
          >
            {error}
          </p>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";

export { Input };
