"use client";

import { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useDocumentFormReferentiels } from "@/features/documents/hooks/useDocumentFormReferentiels";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

import {
  DocumentAgentSchema,
  type DocumentAgentFormValues,
} from "@/features/documents/schemas/document.schema";

interface DocumentFormProps {
  onSubmit: (
    values: DocumentAgentFormValues
  ) => Promise<void>;

  defaultValues?: Partial<DocumentAgentFormValues>;

  isSubmitting?: boolean;

  submitLabel?: string;
}

export default function DocumentAgentForm({
  onSubmit,
  defaultValues,
  isSubmitting = false,
  submitLabel = "Enregistrer le document",
}: DocumentFormProps) {
  const {
    typesDocuments,
    isLoading,
    isError,
  } = useDocumentFormReferentiels();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<DocumentAgentFormValues>({
    resolver: zodResolver(DocumentAgentSchema),

    defaultValues: {
      numero_document: "",
      date_document: "",
      date_expiration: "",
      description: "",

      ...defaultValues,
    },
  });

  const fichier = watch("fichier");

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">
        Chargement des référentiels...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="text-sm text-destructive">
        Impossible de charger les référentiels.
      </p>
    );
  }

  return (
    <form
  onSubmit={handleSubmit(
    (values) => {
      console.log("VALIDATION OK");
      console.log(values);
      onSubmit(values);
    },
    (errors) => {
      console.log("ERREURS RHF");
      console.log(errors);
    }
  )}
  className="space-y-8"
>
      {/* Informations du document */}
      <div>
        <h2 className="text-lg font-semibold">
          Informations du document
        </h2>

        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <FormField
            label="Type de document"
            required
            error={errors.type_document?.message}
          >
            <select
              {...register("type_document", {
                valueAsNumber: true,
              })}
              className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm"
              defaultValue=""
            >
              <option value="" disabled>
                Sélectionner
              </option>

              {typesDocuments.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.libelle}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            label="Numéro du document"
            error={errors.numero_document?.message}
          >
            <Input
              {...register("numero_document")}
            />
          </FormField>
        </div>
      </div>

      {/* Validité */}
      <div>
        <h2 className="text-lg font-semibold">
          Validité
        </h2>

        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <FormField
            label="Date du document"
            error={errors.date_document?.message}
          >
            <Input
              type="date"
              {...register("date_document")}
            />
          </FormField>

          <FormField
            label="Date d'expiration"
            error={errors.date_expiration?.message}
          >
            <Input
              type="date"
              {...register("date_expiration")}
            />
          </FormField>
        </div>
      </div>

      {/* Description */}
      <div>
        <h2 className="text-lg font-semibold">
          Description
        </h2>

        <FormField
          label="Description"
          error={errors.description?.message}
        >
          <textarea
            {...register("description")}
            rows={4}
            className="w-full rounded-md border bg-background px-3 py-2 text-sm"
          />
        </FormField>
      </div>

      {/* Les champs liés au fichier seront ajoutés à l'étape suivante */}

      {/* Fichier */}
        <div>
        <h2 className="text-lg font-semibold">
            Fichier
        </h2>

        <div className="mt-4">
            <FormField
            label="Document"
            required
            error={errors.fichier?.message}
            >
            <Input
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={(event) => {
                const file = event.target.files?.[0];

                if (file) {
                    setValue("fichier", file, {
                    shouldValidate: true,
                    shouldDirty: true,
                    });
                }
                }}
            />

            {fichier && (
                <p className="mt-2 text-sm text-muted-foreground">
                {fichier.name}
                </p>
            )}
            </FormField>
        </div>
        </div>

      <div className="flex justify-end">
        <Button
  type="submit"
  disabled={isSubmitting}
  onClick={() => console.log("Bouton cliqué")}
>
  {isSubmitting ? "Enregistrement..." : submitLabel}
</Button>
      </div>
    </form>
  );
}

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}

function FormField({
  label,
  required = false,
  error,
  children,
}: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        {label}

        {required && (
          <span className="ml-1 text-destructive">
            *
          </span>
        )}
      </label>

      {children}

      {error && (
        <p className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}