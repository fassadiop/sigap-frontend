"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  FormActions,
  FormCard,
  FormDateField,
  FormPage,
  FormSection,
  FormSelect,
  FormTextField,
  FormTextareaField,
} from "@/components/forms";

import {
  AgentSelect,
  ClasseSelect,
  CorpsSelect,
  EchelonSelect,
  GradeSelect,
  PosteSelect,
  StructureSelect,
  UniteSelect,
} from "@/components/selects";

import {
  recrutementSchema,
  RecrutementFormData,
} from "./recrutement.schema";

interface RecrutementFormProps {
  onSubmit: (data: RecrutementFormData) => void;
  isSubmitting?: boolean;
  onCancel?: () => void;
}

export default function RecrutementForm({
  onSubmit,
  isSubmitting = false,
  onCancel,
}: RecrutementFormProps) {
  const {
    control,
    handleSubmit,
  } = useForm<RecrutementFormData>({
    resolver: zodResolver(recrutementSchema),
    defaultValues: {
      agent: 0,
      corps: 0,
      grade: 0,
      classe: 0,
      echelon: 0,
      structure: 0,
      unite: null,
      poste: null,
      date_effet: "",
      reference_acte: "",
      objet: "",
      description: "",
      observation: "",
    },
  });

  return (
    <FormPage
      title="Recrutement"
      description="Créer un événement de recrutement."
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormCard title="Situation administrative">
          <FormSection columns={2}>
            <FormSelect
              control={control}
              name="agent"
              label="Agent"
              required
            >
              {(
                value: number | null | undefined,
                onChange: (value: number | null) => void,
                disabled: boolean
              ) => (
                <AgentSelect
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              )}
            </FormSelect>

            <FormSelect
              control={control}
              name="corps"
              label="Corps"
              required
            >
              {(
                value: number | null | undefined,
                onChange: (value: number | null) => void,
                disabled: boolean
              ) => (
                <CorpsSelect
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              )}
            </FormSelect>

            <FormSelect
              control={control}
              name="grade"
              label="Grade"
              required
            >
              {(
                value: number | null | undefined,
                onChange: (value: number | null) => void,
                disabled: boolean
              ) => (
                <GradeSelect
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              )}
            </FormSelect>

            <FormSelect
              control={control}
              name="classe"
              label="Classe"
              required
            >
              {(
                value: number | null | undefined,
                onChange: (value: number | null) => void,
                disabled: boolean
              ) => (
                <ClasseSelect
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              )}
            </FormSelect>

            <FormSelect
              control={control}
              name="echelon"
              label="Échelon"
              required
            >
              {(
                value: number | null | undefined,
                onChange: (value: number | null) => void,
                disabled: boolean
              ) => (
                <EchelonSelect
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              )}
            </FormSelect>

            <FormSelect
              control={control}
              name="structure"
              label="Structure"
              required
            >
              {(
                value: number | null | undefined,
                onChange: (value: number | null) => void,
                disabled: boolean
              ) => (
                <StructureSelect
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              )}
            </FormSelect>

            <FormSelect
              control={control}
              name="unite"
              label="Unité"
            >
              {(
                value: number | null | undefined,
                onChange: (value: number | null) => void,
                disabled: boolean
              ) => (
                <UniteSelect
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              )}
            </FormSelect>

            <FormSelect
              control={control}
              name="poste"
              label="Poste"
            >
              {(
                value: number | null | undefined,
                onChange: (value: number | null) => void,
                disabled: boolean
              ) => (
                <PosteSelect
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              )}
            </FormSelect>
          </FormSection>
        </FormCard>

        <FormCard title="Affectation">
          <FormSection columns={2}>
            <FormSelect
              control={control}
              name="structure"
              label="Structure"
              required
            >
              {(value, onChange, disabled) => (
                <StructureSelect
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              )}
            </FormSelect>

            <FormSelect
              control={control}
              name="unite"
              label="Unité"
            >
              {(value, onChange, disabled) => (
                <UniteSelect
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              )}
            </FormSelect>

            <FormSelect
              control={control}
              name="poste"
              label="Poste"
            >
              {(value, onChange, disabled) => (
                <PosteSelect
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              )}
            </FormSelect>
          </FormSection>
        </FormCard>

        <FormCard title="Informations de l'événement">
          <FormSection columns={2}>
            <FormDateField
              control={control}
              name="date_effet"
              label="Date d'effet"
              required
            />

            <FormTextField
              control={control}
              name="reference_acte"
              label="Référence de l'acte"
            />

            <FormTextField
              control={control}
              name="objet"
              label="Objet"
              required
            />

            <FormTextareaField
              control={control}
              name="description"
              label="Description"
            />

            <FormTextareaField
              control={control}
              name="observation"
              label="Observation"
            />
          </FormSection>
        </FormCard>

        <FormActions
          isSubmitting={isSubmitting}
          onCancel={onCancel}
        />
      </form>
    </FormPage>
  );
}