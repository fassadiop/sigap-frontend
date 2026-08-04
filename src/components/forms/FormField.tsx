"use client";

import { ReactNode } from "react";
import clsx from "clsx";

interface FormFieldProps {
  id?: string;

  label: string;

  required?: boolean;

  helperText?: string;

  error?: string;

  className?: string;

  children: ReactNode;
}

export default function FormField({
  id,
  label,
  required = false,
  helperText,
  error,
  className,
  children,
}: FormFieldProps) {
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

      {children}

      {!error && helperText && (
        <p className="text-xs text-muted-foreground">
          {helperText}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="text-xs font-medium text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}