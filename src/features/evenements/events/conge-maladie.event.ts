import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import CongeMaladieFields from "@/components/forms/CongeMaladieFields";
import { CongeMaladieSchema } from "@/schemas/conge-maladie.schema";

export const congeMaladieEvent: EventDefinition = createEvent({
  code: "CONGE_MALADIE",

  title: "Congé de maladie",

  renderer: CongeMaladieFields,

  schema: CongeMaladieSchema,

  endpoint: "/rh/conges-maladie/",

  buildPayload(values) {
    return values;
  },
});