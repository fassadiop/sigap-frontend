"use client";

import { Building2, Settings } from "lucide-react";

import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";

import FormField from "@/components/forms/FormField";
import FormSection from "@/components/forms/FormSection";

import StructureSelect from "@/components/selects/StructureSelect";
import UniteSelect from "@/components/selects/UniteSelect";
import TypeUniteSelect from "@/components/selects/TypeUniteSelect";
import AgentSelect from "@/components/selects/AgentSelect";

import {
  UniteSchema,
  type UniteFormData,
} from "@/schemas/organisation/unite.schema";

interface UniteFormProps {
  defaultValues?: Partial<UniteFormData>;
  loading?: boolean;
  onSubmit: SubmitHandler<UniteFormData>;
  onCancel: () => void;
}

export default function UniteForm({
  defaultValues,
  loading = false,
  onSubmit,
  onCancel,
}: UniteFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<UniteFormData>({
    resolver: zodResolver(UniteSchema),

    defaultValues: {
      structure: undefined,

      parent: null,

      type_unite: undefined,

      code: "",

      sigle: "",

      nom: "",

      ordre: 1,

      responsable: null,

      actif: true,

      ...defaultValues,
    },
  });

  const structureId = watch("structure");

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8"
    >
      <FormSection
        title="Organisation"
        description="Position de l'unité dans l'organisation."
        icon={Building2}
      >
                <FormField
          label="Structure"
          required
          error={errors.structure?.message}
        >
          <StructureSelect
            value={watch("structure") ?? null}
            onChange={(value) => {
              if (value !== null) {
                setValue("structure", value, {
                  shouldDirty: true,
                  shouldValidate: true,
                });

                // Réinitialise l'unité parente lorsque la structure change
                setValue("parent", null, {
                  shouldDirty: true,
                });
              }
            }}
          />
        </FormField>

        <FormField
          label="Unité parente"
          helperText="Laisser vide pour une unité de premier niveau."
          error={errors.parent?.message}
        >
          <UniteSelect
            structureId={structureId ?? null}
            value={watch("parent")}
            onChange={(value) =>
              setValue("parent", value, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          />
        </FormField>

        <FormField
          label="Type d'unité"
          required
          error={errors.type_unite?.message}
        >
          <TypeUniteSelect
            value={watch("type_unite") ?? null}
            onChange={(value) => {
              if (value !== null) {
                setValue("type_unite", value, {
                  shouldDirty: true,
                  shouldValidate: true,
                });
              }
            }}
          />
        </FormField>

      </FormSection>

      <FormSection
        title="Identification"
        description="Informations d'identification de l'unité."
        icon={Building2}
      >
        <FormField
          label="Code"
          required
          error={errors.code?.message}
        >
          <Input
            id="code"
            placeholder="Ex : BUR-INF"
            {...register("code")}
          />
        </FormField>

        <FormField
          label="Sigle"
          error={errors.sigle?.message}
        >
          <Input
            id="sigle"
            placeholder="Ex : BI"
            {...register("sigle")}
          />
        </FormField>

        <FormField
          label="Nom"
          required
          className="md:col-span-2"
          error={errors.nom?.message}
        >
          <Input
            id="nom"
            placeholder="Nom de l'unité"
            {...register("nom")}
          />
        </FormField>
      </FormSection>
            <FormSection
        title="Paramètres"
        description="Paramètres de fonctionnement de l'unité."
        icon={Settings}
      >
        <FormField
          label="Responsable"
          error={errors.responsable?.message}
        >
          <AgentSelect
            value={watch("responsable")}
            onChange={(value) =>
              setValue("responsable", value, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          />
        </FormField>

        <FormField
          label="Ordre"
          required
          error={errors.ordre?.message}
        >
          <Input
            id="ordre"
            type="number"
            min={0}
            {...register("ordre", {
              valueAsNumber: true,
            })}
          />
        </FormField>

        <FormField
          label="Unité active"
        >
          <div className="flex items-center gap-3 pt-2">
            <Checkbox
              id="actif"
              checked={watch("actif") ?? true}
              onChange={(event) =>
                setValue(
                  "actif",
                  event.target.checked,
                  {
                    shouldDirty: true,
                  }
                )
              }
            />

            <label
              htmlFor="actif"
              className="cursor-pointer text-sm"
            >
              Cette unité est active
            </label>
          </div>
        </FormField>
      </FormSection>

      <div className="flex items-center justify-end gap-3 border-t pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={loading}
        >
          Annuler
        </Button>

        <Button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Enregistrement..."
            : "Enregistrer"}
        </Button>
      </div>
    </form>
  );
}