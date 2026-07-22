import { EventDefinition } from "../types/event-definition";

export function createEvent<TFormValues = unknown, TPayload = unknown>(
  definition: EventDefinition<TFormValues, TPayload>
): EventDefinition<TFormValues, TPayload> {
  return definition;
}