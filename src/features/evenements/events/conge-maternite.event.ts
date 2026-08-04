import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import CongeMaterniteFields from "@/components/forms/CongeMaterniteFields";
import { CongeMaterniteSchema } from "@/schemas/conge-maternite.schema";

export const congeMaterniteEvent: EventDefinition =
  createEvent({
    code: "CONGE_MATERNITE",

    title: "Congé de maternité",

    renderer: CongeMaterniteFields,

    schema: CongeMaterniteSchema,

    endpoint: "/rh/conges-maternite/",

    buildPayload(values) {
      return values;
    },
  });