// src/features/organisation/components/StructureForm.tsx

"use client";

import { Building2, Phone, Settings } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Checkbox } from "@/components/ui/Checkbox";

import FormField from "@/components/forms/FormField";
import FormSection from "@/components/forms/FormSection";

import StructureSelect from "@/components/selects/StructureSelect";
import TypeStructureSelect from "@/components/selects/TypeStructureSelect";

import {
  StructureSchema,
  type StructureFormData,
} from "@/schemas/organisation/structure.schema";

interface StructureFormProps {
  defaultValues?: Partial<StructureFormData>;

  loading?: boolean;

  onSubmit: SubmitHandler<StructureFormData>;

  onCancel: () => void;
}

export default function StructureForm({
  defaultValues,
  loading = false,
  onSubmit,
  onCancel,
}: StructureFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<StructureFormData>({
    resolver: zodResolver(StructureSchema),

    defaultValues: {
      type_structure: undefined,
      parent: null,

      code: "",
      sigle: "",
      nom: "",

      telephone: "",
      email: "",
      adresse: "",
      site_web: "",

      date_creation: null,

      actif: true,

      ...defaultValues,
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8"
    >
      <FormSection
        title="Informations générales"
        description="Identification de la structure administrative."
        icon={Building2}
      >
            <FormField
            label="Type de structure"
            required
            error={errors.type_structure?.message}
            >
            <TypeStructureSelect
                value={watch("type_structure") ?? null}
                onChange={(value) => {
                if (value !== null) {
                    setValue("type_structure", value, {
                    shouldDirty: true,
                    shouldValidate: true,
                    });
                }
                }}
            />
            </FormField>

            <FormField
            label="Structure parente"
            helperText="Laisser vide pour une structure racine."
            error={errors.parent?.message}
            >
            <StructureSelect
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
            label="Code"
            required
            error={errors.code?.message}
            >
            <Input
                id="code"
                placeholder="Ex : DPM"
                {...register("code")}
            />
            </FormField>

            <FormField
            label="Sigle"
            required
            error={errors.sigle?.message}
            >
            <Input
                id="sigle"
                placeholder="Ex : DPM"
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
                placeholder="Nom complet de la structure"
                {...register("nom")}
            />
            </FormField>

        </FormSection>

              <FormSection
        title="Coordonnées"
        description="Informations de contact de la structure."
        icon={Phone}
      >
        <FormField
          label="Téléphone"
          error={errors.telephone?.message}
        >
          <Input
            id="telephone"
            placeholder="77 000 00 00"
            {...register("telephone")}
          />
        </FormField>

        <FormField
          label="Adresse e-mail"
          error={errors.email?.message}
        >
          <Input
            id="email"
            type="email"
            placeholder="contact@structure.sn"
            {...register("email")}
          />
        </FormField>

        <FormField
          label="Site web"
          className="md:col-span-2"
          error={errors.site_web?.message}
        >
          <Input
            id="site_web"
            placeholder="https://www.structure.sn"
            {...register("site_web")}
          />
        </FormField>

        <FormField
          label="Adresse"
          className="md:col-span-2"
          error={errors.adresse?.message}
        >
          <Textarea
            id="adresse"
            rows={3}
            placeholder="Adresse complète de la structure"
            {...register("adresse")}
          />
        </FormField>
      </FormSection>

      <FormSection
        title="Paramètres"
        description="Paramètres administratifs de la structure."
        icon={Settings}
      >
        <FormField
          label="Date de création"
          error={errors.date_creation?.message}
        >
          <Input
            id="date_creation"
            type="date"
            {...register("date_creation")}
          />
        </FormField>

        <FormField
          label="Structure active"
        >
          <div className="flex items-center gap-3 pt-2">
            <Checkbox
              id="actif"
              checked={watch("actif") ?? false}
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
              className="text-sm cursor-pointer"
            >
              Cette structure est active
            </label>
          </div>
        </FormField>
      </FormSection>
            <div className="flex items-center justify-end gap-3 border-t pt-6">
        <Button
          type="button"
          variant="outline"
          disabled={loading}
          onClick={onCancel}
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