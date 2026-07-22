// src/components/forms/EvenementForm.tsx

"use client";

import { ReactNode } from "react";
import {
  FieldValues,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";

interface EvenementFormProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;
  isSubmitting?: boolean;
  onCancel?: () => void;

  informationsGenerales?: ReactNode;
  acteAdministratif?: ReactNode;

  children: ReactNode;
}

export default function EvenementForm<T extends FieldValues>({
  form,
  onSubmit,
  isSubmitting = false,
  onCancel,

  informationsGenerales,
  acteAdministratif,

  children,
}: EvenementFormProps<T>) {
  return (
    <form
    onSubmit={form.handleSubmit(
        onSubmit,
        (errors) => {
            console.log("ERREURS :", errors);
        }
    )}
    className="space-y-6"
>
      {/* =============================================================== */}
      {/* Informations générales */}
      {/* =============================================================== */}

      <section className="rounded-lg border bg-card shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold">
            Informations générales
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
          {informationsGenerales}
        </div>
      </section>

      {/* =============================================================== */}
      {/* Acte administratif */}
      {/* =============================================================== */}

      <section className="rounded-lg border bg-card shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold">
            Acte administratif
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
          {acteAdministratif}
        </div>
      </section>

      {/* =============================================================== */}
      {/* Informations spécifiques */}
      {/* =============================================================== */}

      <section className="rounded-lg border bg-card shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold">
            Informations spécifiques
          </h2>
        </div>

        <div className="p-6">
          {children}
        </div>
      </section>

      {/* =============================================================== */}
      {/* Actions */}
      {/* =============================================================== */}

      <div className="flex justify-end gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border px-4 py-2 text-sm font-medium transition hover:bg-muted"
          >
            Annuler
          </button>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition disabled:opacity-50"
        >
          {isSubmitting ? "Enregistrement..." : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}