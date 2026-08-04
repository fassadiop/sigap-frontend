"use client";

import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";
import clsx from "clsx";

interface FormSectionProps {
  title: string;
  description?: string;

  icon?: LucideIcon;

  children: ReactNode;

  columns?: 0 | 1 | 2;

  className?: string;
}

export default function FormSection({
  title,
  description,
  icon: Icon,
  children,
  columns = 2,
  className,
}: FormSectionProps) {
  return (
    <section
      className={clsx(
        "rounded-xl border bg-card shadow-sm",
        className
      )}
    >
      <header className="border-b bg-muted/30 px-6 py-4">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
          )}

          <div>
            <h2 className="text-lg font-semibold">
              {title}
            </h2>

            {description && (
              <p className="mt-1 text-sm text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        </div>
      </header>

      <div
        className={clsx(
          "p-6",
          columns === 2 &&
            "grid grid-cols-1 gap-6 md:grid-cols-2",
          columns === 1 &&
            "space-y-6",
          columns === 0 &&
            "space-y-6"
        )}
      >
        {children}
      </div>
    </section>
  );
}