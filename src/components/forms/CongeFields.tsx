"use client";

import { UseFormReturn } from "react-hook-form";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";
import TypeCongeSelect from "../selects/TypeCongeSelect";
import DecisionCongeSelect from "../selects/DecisionCongeSelect";

interface CongeFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function CongeFields({
  form,
}: CongeFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="type_conge"
          className="mb-2 block text-sm font-medium"
        >
          Type de congé
        </label>

        <TypeCongeSelect
          value={form.watch("conge.type_conge") ?? null}
          onChange={(value) =>
            form.setValue(
              "conge.type_conge",
              value ?? 0,
              {
                shouldDirty: true,
                shouldValidate: true,
              }
            )
          }
        />
      </div>

      <div>
        <label
          htmlFor="date_cessation_service"
          className="mb-2 block text-sm font-medium"
        >
          Date de cessation de service
        </label>

        <Input
          id="date_cessation_service"
          type="date"
          {...form.register("conge.date_cessation_service")}
        />
      </div>

      <div>
        <label
          htmlFor="date_reprise"
          className="mb-2 block text-sm font-medium"
        >
          Date de reprise
        </label>

        <Input
          id="date_reprise"
          type="date"
          {...form.register("conge.date_reprise")}
        />
      </div>

      <div>
        <label
          htmlFor="decision_conge"
          className="mb-2 block text-sm font-medium"
        >
          Décision de congé
        </label>

        <DecisionCongeSelect
          agentId={form.watch("agent")}
          value={form.watch("conge.decision_conge") ?? null}
          onChange={(value) =>
              form.setValue(
                  "conge.decision_conge",
                  value ?? 0,
                  {
                      shouldDirty: true,
                      shouldValidate: true,
                  }
              )
          }
      />
      </div>
    </div>
  );
}