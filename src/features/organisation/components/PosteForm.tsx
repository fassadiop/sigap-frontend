// src/features/organisation/components/PosteForm.tsx

"use client";

import { Building2, Settings } from "lucide-react";

import {
  useForm,
  type SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";

import FormField from "@/components/forms/FormField";
import FormSection from "@/components/forms/FormSection";

import StructureSelect from "@/components/selects/StructureSelect";
import UniteSelect from "@/components/selects/UniteSelect";
import HierarchieSelect from "@/components/selects/HierarchieSelect";

import {
  PosteSchema,
  type PosteFormData,
} from "@/schemas/organisation/poste.schema";

interface PosteFormProps {
  defaultValues?: Partial<PosteFormData>;

  loading?: boolean;

  onSubmit: SubmitHandler<PosteFormData>;

  onCancel: () => void;
}

export default function PosteForm({
  defaultValues,
  loading = false,
  onSubmit,
  onCancel,
}: PosteFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PosteFormData>({
    resolver: zodResolver(PosteSchema),

    defaultValues: {
      structure: undefined,

      unite: null,

      code: "",

      libelle: "",

      description: "",

      hierarchie_minimale: null,

      est_responsable: false,

      est_budgetise: true,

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
        description="Position du poste dans l'organisation."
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
              setValue("structure", value ?? 0, {
                shouldDirty: true,
                shouldValidate: true,
              });

              setValue("unite", null, {
                shouldDirty: true,
                shouldValidate: true,
              });
            }}
          />
        </FormField>

        <FormField
          label="Unité"
          helperText="Laisser vide si le poste est rattaché directement à la structure."
          error={errors.unite?.message}
        >
          <UniteSelect
            structureId={structureId ?? null}
            value={watch("unite")}
            onChange={(value) =>
              setValue("unite", value, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          />
        </FormField>
      </FormSection>

      <FormSection
        title="Identification"
        description="Informations d'identification du poste."
        icon={Building2}
      >
        <FormField
          label="Code"
          required
          error={errors.code?.message}
        >
          <Input
            id="code"
            placeholder="Ex : CHEF-BI"
            {...register("code")}
          />
        </FormField>

        <FormField
          label="Libellé"
          required
          error={errors.libelle?.message}
        >
          <Input
            id="libelle"
            placeholder="Ex : Chef du Bureau Informatique"
            {...register("libelle")}
          />
        </FormField>

        <FormField
                className="md:col-span-2"
                label="Description"
                error={errors.description?.message}
            >
            <textarea
                rows={4}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                {...register("description")}
            />
            </FormField>

            </FormSection>

            <FormSection
                title="Paramètres"
                description="Paramètres du poste."
                icon={Settings}
            >
              <FormField
                label="Hiérarchie minimale"
                error={errors.hierarchie_minimale?.message}
                helperText="Hiérarchie minimale requise pour occuper ce poste."
              >
                <HierarchieSelect
                  value={watch("hierarchie_minimale")}
                  onChange={(value) =>
                    setValue("hierarchie_minimale", value, {
                      shouldDirty: true,
                      shouldValidate: true,
                    })
                  }
                />
              </FormField>

              <FormField
                  label="Poste de responsabilité"
              >
              <div className="flex items-center gap-3 pt-2">
                  <Checkbox
                      id="est_responsable"
                      checked={
                          watch("est_responsable") ??
                          false
                      }
                      onChange={(event) =>
                          setValue(
                          "est_responsable",
                          event.target.checked,
                          {
                              shouldDirty: true,
                          }
                          )
                      }
                  />

                  <label
                      htmlFor="est_responsable"
                      className="cursor-pointer text-sm"
                      >
                      Ce poste est un poste de responsabilité.
                  </label>
              </div>
              </FormField>

              <FormField
              label="Poste budgétisé"
              >
              <div className="flex items-center gap-3 pt-2">
                  <Checkbox
                      id="est_budgetise"
                      checked={
                          watch("est_budgetise") ??
                          true
                      }
                      onChange={(event) =>
                          setValue(
                          "est_budgetise",
                          event.target.checked,
                          {
                              shouldDirty: true,
                          }
                          )
                      }
                  />

                  <label
                      htmlFor="est_budgetise"
                      className="cursor-pointer text-sm"
                      >
                      Ce poste est budgétisé.
                  </label>
              </div>
              </FormField>

              <FormField
              label="Poste actif"
              >
              <div className="flex items-center gap-3 pt-2">
                  <Checkbox
                      id="actif"
                      checked={
                          watch("actif") ??
                          true
                      }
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
                      Ce poste est actif.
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