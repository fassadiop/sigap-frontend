"use client";

import { Loader2, Save, X } from "lucide-react";

import { Button } from "@/components/ui/Button";

interface FormActionsProps {
  isSubmitting?: boolean;

  submitLabel?: string;

  cancelLabel?: string;

  onCancel?: () => void;

  className?: string;

  submitVariant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
}

export default function FormActions({
  isSubmitting = false,
  submitLabel = "Enregistrer",
  cancelLabel = "Annuler",
  onCancel,
  className,
  submitVariant = "default",
}: FormActionsProps) {
  return (
    <div
      className={[
        "flex justify-end gap-3 border-t pt-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {onCancel && (
        <Button
          type="button"
          variant="outline"
          disabled={isSubmitting}
          onClick={onCancel}
        >
          <X className="size-4" />
          {cancelLabel}
        </Button>
      )}

      <Button
        type="submit"
        variant={submitVariant}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Enregistrement...
          </>
        ) : (
          <>
            <Save className="size-4" />
            {submitLabel}
          </>
        )}
      </Button>
    </div>
  );
}