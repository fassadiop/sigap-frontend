import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface DashboardSectionProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export default function DashboardSection({
  title,
  description,
  icon,
  actions,
  children,
  className,
  contentClassName,
}: DashboardSectionProps) {
  return (
    <Card
      className={cn(
        "border-0 shadow-sm transition-all duration-200 hover:shadow-md",
        className
      )}
    >
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
        <div className="flex items-start gap-3">
          {icon && (
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              {icon}
            </div>
          )}

          <div>
            <CardTitle className="text-lg font-semibold">
              {title}
            </CardTitle>

            {description && (
              <p className="mt-1 text-sm text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        </div>

        {actions}
      </CardHeader>

      <CardContent
        className={cn("pt-0", contentClassName)}
      >
        {children}
      </CardContent>
    </Card>
  );
}