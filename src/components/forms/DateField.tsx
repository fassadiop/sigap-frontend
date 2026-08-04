"use client";

import { InputHTMLAttributes } from "react";
import clsx from "clsx";

interface DateFieldProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "type"
  > {
  label: string;

  error?: string;

  required?: boolean;

  helperText?: string;

  className?: string;
}

export default function DateField({
  label,
  error,
 required = false,
  helperText,
  className,
  id,
  ...props
}: DateFieldProps) {
  return (
    <div className={clsx("space-y-2", className)}>
      <label
        htmlFor={id}
        className="block text-sm font-medium"
      >
        {label}

        {required && (
          <span className="ml-1 text-destructive">*</span>
        )}
      </label>

      <input
        id={id}
        type="date"
        className={clsx(
          "w-full rounded-lg border bg-background px-3 py-2.5 text-sm transition",
          "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
          error &&
            "border-destructive focus:ring-destructive/20"
        )}
        {...props}
      />

      {helperText && !error && (
        <p className="text-xs text-muted-foreground">
          {helperText}
        </p>
      )}

      {error && (
        <p className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}