import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import RepriseServiceFields
  from "@/components/forms/RepriseServiceFields";

import {
  RepriseServiceSchema,
} from "@/schemas/reprise-service.schema";

export const repriseServiceEvent: EventDefinition =
  createEvent({
    code: "REPRISE_SERVICE",

    title: "Reprise de service",

    renderer: RepriseServiceFields,

    schema: RepriseServiceSchema,

    endpoint: "/rh/reprises-service/",

    buildPayload(values) {
      return values;
    },
  });