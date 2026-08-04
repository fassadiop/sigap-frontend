"use client";

import { TextareaHTMLAttributes } from "react";
import clsx from "clsx";

interface TextAreaFieldProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;

  error?: string;

  required?: boolean;

  helperText?: string;

  className?: string;
}

export default function TextAreaField({
  label,
  error,
  required = false,
  helperText,
  className,
  id,
  rows = 4,
  ...props
}: TextAreaFieldProps) {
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

      <textarea
        id={id}
        rows={rows}
        className={clsx(
          "w-full rounded-lg border bg-background px-3 py-2.5 text-sm transition",
          "placeholder:text-muted-foreground",
          "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
          "resize-y",
          error && "border-destructive focus:ring-destructive/20"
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