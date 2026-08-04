"use client";

import { ReactNode } from "react";
import {
  FieldValues,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";

import {
  ClipboardList,
  FileText,
  Settings,
} from "lucide-react";

import FormSection from "./FormSection";

interface EvenementFormProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;

  isSubmitting?: boolean;
  onCancel?: () => void;

  informationsGenerales?: ReactNode;
  acteAdministratif?: ReactNode;

  children: ReactNode;
}

export default function EvenementForm<
  T extends FieldValues
>({
  form,
  onSubmit,

  isSubmitting = false,
  onCancel,

  informationsGenerales,
  acteAdministratif,

  children,
}: EvenementFormProps<T>) {
  console.log("isSubmitting =", isSubmitting);
  return (
    <form
      onSubmit={form.handleSubmit(
        onSubmit,
        (errors) => {
          console.log(errors);
        }
      )}
      className="space-y-8"
    >
      {/* ========================================================= */}
      {/* Informations générales */}
      {/* ========================================================= */}

      <FormSection
        title="Informations générales"
        description="Renseignez les informations communes à l'événement."
        icon={ClipboardList}
        columns={0}
      >
        {informationsGenerales}
      </FormSection>

      {/* ========================================================= */}
      {/* Acte administratif */}
      {/* ========================================================= */}

      <FormSection
        title="Acte administratif"
        description="Référencez l'acte administratif associé."
        icon={FileText}
      >
        {acteAdministratif}
      </FormSection>

      {/* ========================================================= */}
      {/* Informations spécifiques */}
      {/* ========================================================= */}

      <FormSection
        title="Informations spécifiques"
        description="Complétez les informations propres au type d'événement."
        icon={Settings}
        columns={1}
      >
        {children}
      </FormSection>

      {/* ========================================================= */}
      {/* Actions */}
      {/* ========================================================= */}

      <div className="sticky bottom-0 z-10 flex justify-end gap-3 rounded-xl border bg-background/95 p-4 backdrop-blur">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border px-5 py-2.5 text-sm font-medium transition hover:bg-muted"
          >
            Annuler
          </button>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting
            ? "Enregistrement..."
            : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}