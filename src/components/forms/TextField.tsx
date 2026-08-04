"use client";

import { InputHTMLAttributes } from "react";
import clsx from "clsx";

import FormField from "./FormField";

interface TextFieldProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;

  error?: string;

  helperText?: string;

  required?: boolean;

  className?: string;
}

export default function TextField({
  label,
  error,
  helperText,
  required,
  className,
  id,
  ...props
}: TextFieldProps) {
  return (
    <FormField
      id={id}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
      className={className}
    >
      <input
        id={id}
        className={clsx(
          "w-full rounded-lg border bg-background px-3 py-2.5 text-sm transition",
          "placeholder:text-muted-foreground",
          "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
          error &&
            "border-destructive focus:ring-destructive/20"
        )}
        {...props}
      />
    </FormField>
  );
}