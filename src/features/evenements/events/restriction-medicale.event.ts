import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import RestrictionMedicaleFields
  from "@/components/forms/RestrictionMedicaleFields";

import { RestrictionMedicaleSchema } from "@/schemas/restriction-medicale";

export const restrictionMedicaleEvent: EventDefinition =
  createEvent({
    code: "RESTRICTION_MEDICALE",

    title: "Restriction médicale",

    renderer: RestrictionMedicaleFields,

    schema: RestrictionMedicaleSchema,

    endpoint: "/rh/restrictions-medicales/",

    buildPayload(values) {
      return values;
    },
  });