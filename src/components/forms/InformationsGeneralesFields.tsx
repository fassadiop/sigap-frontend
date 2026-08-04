"use client";

import {
  Control,
  Controller,
  FieldValues,
  Path,
} from "react-hook-form";

import { AgentAutocomplete } from "@/components/selects";
import { Agent } from "@/services/agent.service";
import FormField from "./FormField";
import DateField from "./DateField";

interface InformationsGeneralesFieldsProps<
  T extends FieldValues
> {
  control: Control<T>;

  selectedAgent: Agent | null;

  onSelectedAgentChange: (
    agent: Agent | null
  ) => void;
}

export default function InformationsGeneralesFields<
  T extends FieldValues
>({
  control,
  selectedAgent,
  onSelectedAgentChange,
}: InformationsGeneralesFieldsProps<T>) {
  return (
    <>
      <Controller
        name={"agent" as Path<T>}
        control={control}
        render={({ field, fieldState }) => (
          <FormField
            label="Agent"
            required
            error={fieldState.error?.message}
          >
            <AgentAutocomplete
              value={field.value as number | null}
              selectedAgent={selectedAgent}
              onChange={(agent) => {
                onSelectedAgentChange(agent);
                field.onChange(agent?.id ?? null);
              }}
            />
          </FormField>
        )}
      />

      <Controller
        name={"date_effet" as Path<T>}
        control={control}
        render={({ field, fieldState }) => (
          <DateField
            id="date_effet"
            label="Date d'effet"
            required
            error={fieldState.error?.message}
            {...field}
            value={field.value ?? ""}
          />
        )}
      />

      <Controller
        name={"date_fin" as Path<T>}
        control={control}
        render={({ field, fieldState }) => (
          <DateField
            id="date_fin"
            label="Date de fin"
            error={fieldState.error?.message}
            {...field}
            value={field.value ?? ""}
          />
        )}
      />
    </>
  );
}