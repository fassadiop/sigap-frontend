"use client";

import { UseFormReturn } from "react-hook-form";

import { eventEngine } from "@/features/evenements/engine";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface TypeEvenementRendererProps {
  code?: string;
  form: UseFormReturn<EvenementFormData>;
}

export default function TypeEvenementRenderer({
  code,
  form,
}: TypeEvenementRendererProps) {
  if (!code) {
    return (
      <div className="rounded-md border border-dashed p-8 text-center text-sm text-muted-foreground">
        Sélectionnez un type d'événement.
      </div>
    );
  }

  const Renderer = eventEngine.getRenderer(code);

  if (!Renderer) {
    return (
      <div className="rounded-md border border-dashed p-8 text-center text-sm text-muted-foreground">
        Type d'événement non pris en charge : <strong>{code}</strong>
      </div>
    );
  }

  return <Renderer form={form} />;
}