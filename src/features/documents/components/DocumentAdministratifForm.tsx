"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

import {
  DocumentAdministratifSchema,
  DocumentAdministratifFormValues,
} from "../schemas/document.schema";

import EvenementAutocomplete from "@/features/evenements/components/EvenementAutocomplete";

import type { EvenementRecherche } from "@/services/evenements.service";

import type { TypeDocument, Structure } from "@/types/referentiel";

interface DocumentFormProps {
  typeDocuments: TypeDocument[];

  structures: Structure[];

  defaultValues?: Partial<DocumentAdministratifFormValues>;

  onSubmit: (
    values: DocumentAdministratifFormValues
  ) => void;

  onCancel: () => void;

  loading?: boolean;
}

export default function DocumentAdministratifForm({
  typeDocuments,
  structures,
  defaultValues,
  onSubmit,
  onCancel,
  loading = false,
}: DocumentFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<DocumentAdministratifFormValues>({
    resolver: zodResolver(
      DocumentAdministratifSchema
    ),
    defaultValues: {
      fichiers: [],
      ...defaultValues,
    },
  });

  const [selectedEvenement, setSelectedEvenement] =
  useState<EvenementRecherche | null>(null);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <div className="grid gap-6 md:grid-cols-2">

        <div>
          <div>
            <label className="mb-2 block text-sm font-medium">
              Événement *
            </label>

            <EvenementAutocomplete
              evenementId={watch("evenement")}
              selectedEvenement={selectedEvenement}
              onChange={(evenement) => {
                setSelectedEvenement(evenement);

                setValue(
                  "evenement",
                  evenement?.id ?? 0,
                  {
                    shouldValidate: true,
                  }
                );
              }}
            />

            {errors.evenement && (
              <p className="mt-1 text-sm text-destructive">
                {errors.evenement.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Type de document *
          </label>

          <select
            className="w-full rounded-md border px-3 py-2"
            {...register("type_document", {
              valueAsNumber: true,
            })}
          >
            <option value="">
              Sélectionner...
            </option>

            {typeDocuments.map((item) => (
              <option
                key={item.id}
                value={item.id}
              >
                {item.libelle}
              </option>
            ))}
          </select>

          {errors.type_document && (
            <p className="mt-1 text-sm text-destructive">
              {errors.type_document.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Structure émettrice *
          </label>

          <select
            className="w-full rounded-md border px-3 py-2"
            {...register(
              "structure_emettrice",
              {
                valueAsNumber: true,
              }
            )}
          >
            <option value="">
              Sélectionner...
            </option>

            {structures.map((item) => (
              <option
                key={item.id}
                value={item.id}
              >
                {item.nom}
              </option>
            ))}
          </select>

          {errors.structure_emettrice && (
            <p className="mt-1 text-sm text-destructive">
              {
                errors.structure_emettrice
                  .message
              }
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Numéro du document
          </label>

          <Input
            {...register("numero_document")}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Date du document *
          </label>

          <Input
            type="date"
            {...register("date_document")}
          />

          {errors.date_document && (
            <p className="mt-1 text-sm text-destructive">
              {errors.date_document.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Signataire
          </label>

          <Input
            {...register("signataire")}
          />
        </div>

      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Description
        </label>

        <textarea
          rows={4}
          className="w-full rounded-md border px-3 py-2"
          {...register("description")}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Documents *
        </label>

        <Input
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          onChange={(event) => {
            const nouveauxFichiers = Array.from(
              event.target.files ?? []
            );

            const fichiersActuels = watch("fichiers") ?? [];

            setValue(
              "fichiers",
              [
                ...fichiersActuels,
                ...nouveauxFichiers,
              ],
              {
                shouldValidate: true,
                shouldDirty: true,
              }
            );

            // Permet de re-sélectionner le même fichier si besoin
            event.target.value = "";
          }}
        />

        {watch("fichiers")?.length > 0 && (
          <div className="mt-3 space-y-2 rounded-md border p-3">

            {watch("fichiers").map((fichier, index) => (
              <div
                key={`${fichier.name}-${index}`}
                className="flex items-center justify-between rounded-md border px-3 py-2"
              >
                <div>
                  <p className="font-medium">
                    {fichier.name}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {(fichier.size / 1024).toFixed(1)} Ko
                  </p>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    const nouveauxFichiers =
                      watch("fichiers").filter(
                        (_, i) => i !== index
                      );

                    setValue(
                      "fichiers",
                      nouveauxFichiers,
                      {
                        shouldValidate: true,
                      }
                    );
                  }}
                >
                  <Trash2 className="h-4 w-4"/>
                </Button>
              </div>
            ))}

          </div>
        )}

        {errors.fichiers && (
          <p className="mt-1 text-sm text-destructive">
            {errors.fichiers.message}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-3">

        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Annuler
        </Button>

        <Button
          type="submit"
          disabled={loading}
        >
          Enregistrer
        </Button>

      </div>
    </form>
  );
}