import { ComponentType } from "react";
import { ZodTypeAny } from "zod";
import { EventRendererProps } from "./event-renderer-props";

export interface EventDefinition<
  TFormValues = unknown,
  TPayload = unknown
> {
  code: string;

  title: string;

  renderer: ComponentType<EventRendererProps<any>>;

  schema: ZodTypeAny;

  buildPayload: (values: TFormValues) => TPayload;

  endpoint: string;
}