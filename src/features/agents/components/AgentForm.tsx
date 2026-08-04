"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

import {
  agentSchema,
  type AgentFormValues,
} from "@/features/agents/schemas/agent.schema";

import { useAgentFormReferentiels } from "@/features/agents/hooks/useAgentFormReferentiels";

interface AgentFormProps {
  onSubmit: (
    values: AgentFormValues
  ) => Promise<void>;

  defaultValues?: Partial<AgentFormValues>;

  isSubmitting?: boolean;

  submitLabel?: string;
}

export default function AgentForm({
  onSubmit,
  defaultValues,
  isSubmitting = false,
  submitLabel = "Enregistrer l'agent",
}: AgentFormProps) {
  const {
    nationalites,
    statuts,
    etatsCivils,
    isLoading,
    isError,
  } = useAgentFormReferentiels();

  const {
    register,
    control,
    handleSubmit,
    formState: {
      errors,
    },
  } = useForm<AgentFormValues>({
    resolver: zodResolver(agentSchema),

    defaultValues: {
      matricule: "",
      numero_solde: "",
      nom: "",
      prenom: "",
      telephone: "",
      email: "",
      adresse: "",
      lieu_naissance: "",
      nom_jeune_fille: "",

      ...defaultValues,
    },
  });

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
        Impossible de charger les référentiels
        nécessaires au formulaire.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8"
    >
      {/* Identification */}

      <div>
        <h2 className="text-lg font-semibold">
          Identification
        </h2>

        <div>
          <h2 className="text-lg font-semibold">
            Photo
          </h2>

          <div className="mt-4">
            <FormField
              label="Photo de l'agent"
              error={errors.photo?.message}
            >
              <Controller
                name="photo"
                control={control}
                render={({ field }) => (
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      field.onChange(
                        e.target.files?.[0] ?? null
                      );
                    }}
                  />
                )}
              />
            </FormField>
          </div>
        </div>

        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <FormField
            label="Matricule"
            error={errors.matricule?.message}
          >
            <Input
              {...register("matricule")}
              placeholder="Matricule"
            />
          </FormField>

          <FormField
            label="Numéro de contrat"
            error={errors.numero_solde?.message}
          >
            <Input
              {...register("numero_solde")}
              placeholder="Numéro de contrat"
            />
          </FormField>

          <FormField
            label="Prénom"
            required
            error={errors.prenom?.message}
          >
            <Input {...register("prenom")} />
          </FormField>

          <FormField
            label="Nom"
            required
            error={errors.nom?.message}
          >
            <Input {...register("nom")} />
          </FormField>

          <FormField
            label="Sexe"
            required
            error={errors.sexe?.message}
          >
            <select
                {...register("sexe", {
                    valueAsNumber: true,
                })}
                className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm"
                defaultValue=""
            >
              <option value="" disabled>
                Sélectionner
              </option>

              <option value="1">
                Masculin
              </option>

              <option value="2">
                Féminin
              </option>
            </select>
          </FormField>

          <FormField
            label="Nom de jeune fille"
            error={errors.nom_jeune_fille?.message}
          >
            <Input
              {...register("nom_jeune_fille")}
            />
          </FormField>
        </div>
      </div>

      {/* Naissance */}

      <div>
        <h2 className="text-lg font-semibold">
          Informations de naissance
        </h2>

        <div className="mt-4 grid gap-5 md:grid-cols-3">
          <FormField
            label="Date de naissance"
            required
            error={errors.date_naissance?.message}
          >
            <Input
              type="date"
              {...register("date_naissance")}
            />
          </FormField>

          <FormField
            label="Lieu de naissance"
            required
            error={errors.lieu_naissance?.message}
          >
            <Input
              {...register("lieu_naissance")}
            />
          </FormField>

          <FormField
            label="Nationalité"
            required
            error={errors.nationalite?.message}
          >
            <select
                {...register("nationalite", {
                    valueAsNumber: true,
                })}
                className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm"
                defaultValue=""
            >
              <option value="" disabled>
                Sélectionner
              </option>

              {nationalites.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.libelle}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </div>

      {/* Situation */}

      <div>
        <h2 className="text-lg font-semibold">
          Situation administrative
        </h2>

        <div className="mt-4 grid gap-5 md:grid-cols-3">
          <FormField
            label="Statut"
            required
            error={errors.statut?.message}
          >
            <select
                {...register("statut", {
                    valueAsNumber: true,
                })}
                className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm"
                defaultValue=""
            >
              <option value="" disabled>
                Sélectionner
              </option>

              {statuts.map((item) => (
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
            label="État civil"
            required
            error={errors.etat_civil?.message}
          >
            <select
                {...register("etat_civil", {
                    valueAsNumber: true,
                })}
                className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm"
                defaultValue=""
            >
              <option value="" disabled>
                Sélectionner
              </option>

              {etatsCivils.map((item) => (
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
            label="Date de recrutement"
            required
            error={errors.date_recrutement?.message}
          >
            <Input
              type="date"
              {...register("date_recrutement")}
            />
          </FormField>
        </div>
      </div>

      {/* Coordonnées */}

      <div>
        <h2 className="text-lg font-semibold">
          Coordonnées
        </h2>

        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <FormField
            label="Téléphone"
            error={errors.telephone?.message}
          >
            <Input
              {...register("telephone")}
            />
          </FormField>

          <FormField
            label="Adresse e-mail"
            error={errors.email?.message}
          >
            <Input
              type="email"
              {...register("email")}
            />
          </FormField>

          <div className="md:col-span-2">
            <FormField
              label="Adresse"
              error={errors.adresse?.message}
            >
              <Input
                {...register("adresse")}
              />
            </FormField>
          </div>
        </div>
      </div>

      {/* Actions */}

      <div className="flex justify-end border-t pt-6">
        <Button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Enregistrement..."
            : submitLabel}
        </Button>
      </div>
    </form>
  );
}

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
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