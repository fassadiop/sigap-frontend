// src/features/evenements/events/inaptitude-medicale.ts

import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import InaptitudeMedicaleFields
  from "@/components/forms/InaptitudeMedicaleFields";

import {
  InaptitudeMedicaleSchema,
} from "@/schemas/inaptitude-medicale.schema";

export const inaptitudeMedicaleEvent: EventDefinition =
  createEvent({
    code: "INAPTITUDE_MEDICALE",

    title: "Inaptitude médicale",

    renderer: InaptitudeMedicaleFields,

    schema: InaptitudeMedicaleSchema,

    endpoint: "/rh/inaptitudes-medicales/",

    buildPayload(values) {
      return values;
    },
  });