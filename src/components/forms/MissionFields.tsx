"use client";

import { UseFormReturn } from "react-hook-form";

import { Input, Textarea } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface MissionFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function MissionFields({
  form,
}: MissionFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="destination"
          className="mb-2 block text-sm font-medium"
        >
          Destination
        </label>
        <Input
          id="destination"
          {...form.register("mission.destination")}
        />
      </div>

      <div>
        <label
          htmlFor="objet_mission"
          className="mb-2 block text-sm font-medium"
        >
          Objet de la mission
        </label>
        <Input
          id="objet_mission"
          {...form.register("mission.objet_mission")}
        />
      </div>

      <div>
        <label
          htmlFor="date_depart"
          className="mb-2 block text-sm font-medium"
        >
          Date de départ
        </label>
        <Input
          id="date_depart"
          type="date"
          {...form.register("mission.date_depart")}
        />
      </div>

      <div>
        <label
          htmlFor="date_retour"
          className="mb-2 block text-sm font-medium"
        >
          Date de retour
        </label>
        <Input
          id="date_retour"
          type="date"
          {...form.register("mission.date_retour")}
        />
      </div>

      <div>
        <label
          htmlFor="moyen_transport"
          className="mb-2 block text-sm font-medium"
        >
          Moyen de transport
        </label>
        <Input
          id="moyen_transport"
          {...form.register("mission.moyen_transport")}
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
          {...form.register("mission.observations")}
        />
      </div>
    </div>
  );
}