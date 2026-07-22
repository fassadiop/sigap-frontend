// src/components/forms/FormActions.tsx

"use client";

import { Button } from "@/components/ui/Button";

interface FormActionsProps {
  isSubmitting?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
  onCancel?: () => void;
}

export default function FormActions({
  isSubmitting = false,
  submitLabel = "Enregistrer",
  cancelLabel = "Annuler",
  onCancel,
}: FormActionsProps) {
  return (
    <div className="flex justify-end gap-3 border-t pt-6">
      {onCancel && (
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          {cancelLabel}
        </Button>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting
          ? "Enregistrement..."
          : submitLabel}
      </Button>
    </div>
  );
}