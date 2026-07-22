"use client";

import { UseFormReturn } from "react-hook-form";

import { Input, Textarea } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface DecorationFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function DecorationFields({
  form,
}: DecorationFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="type_decoration"
          className="mb-2 block text-sm font-medium"
        >
          Type de décoration
        </label>
        <Input
          id="type_decoration"
          {...form.register("decoration.type_decoration", {
            valueAsNumber: true,
          })}
        />
      </div>

      <div>
        <label
          htmlFor="distinction"
          className="mb-2 block text-sm font-medium"
        >
          Distinction
        </label>
        <Input
          id="distinction"
          {...form.register("decoration.distinction")}
        />
      </div>

      <div>
        <label
          htmlFor="date_decoration"
          className="mb-2 block text-sm font-medium"
        >
          Date de décoration
        </label>
        <Input
          id="date_decoration"
          type="date"
          {...form.register("decoration.date_decoration")}
        />
      </div>

      <div>
        <label
          htmlFor="autorite_delivrance"
          className="mb-2 block text-sm font-medium"
        >
          Autorité de délivrance
        </label>
        <Input
          id="autorite_delivrance"
          {...form.register("decoration.autorite_delivrance")}
        />
      </div>

      <div className="md:col-span-2">
        <label
          htmlFor="observations"
          className="mb-2 block text-sm font-medium"
        >
          Observations
        </label>
        <Textarea
          id="observations"
          {...form.register("decoration.observations")}
        />
      </div>
    </div>
  );
}