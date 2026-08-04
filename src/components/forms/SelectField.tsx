"use client";

import clsx from "clsx";
import { SelectHTMLAttributes } from "react";

export interface SelectOption {
  value: number | string;
  label: string;
  disabled?: boolean;
}

interface SelectFieldProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  label: string;

  options: SelectOption[];

  placeholder?: string;

  error?: string;

  helperText?: string;

  required?: boolean;

  className?: string;
}

export default function SelectField({
  label,
  options,
  placeholder = "Sélectionner...",
  error,
  helperText,
  required = false,
  className,
  id,
  ...props
}: SelectFieldProps) {
  return (
    <div className={clsx("space-y-2", className)}>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-foreground"
      >
        {label}

        {required && (
          <span className="ml-1 text-destructive">*</span>
        )}
      </label>

      <select
        id={id}
        className={clsx(
          "w-full rounded-lg border bg-background px-3 py-2.5 text-sm transition",
          "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
          error &&
            "border-destructive focus:ring-destructive/20"
        )}
        {...props}
      >
        <option value="">
          {placeholder}
        </option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>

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