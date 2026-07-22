import { FieldValues, UseFormReturn } from "react-hook-form";

export interface EventRendererProps<T extends FieldValues = FieldValues> {
  form: UseFormReturn<T>;
}