import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import AccidentTravailFields from "@/components/forms/AccidentTravailFields";

import {
  AccidentTravailSchema,
} from "@/schemas/accident-travail.schema";

export const accidentTravailEvent: EventDefinition =
  createEvent({
    code: "ACCIDENT_TRAVAIL",

    title: "Accident du travail",

    renderer: AccidentTravailFields,

    schema: AccidentTravailSchema,

    endpoint: "/rh/accidents-travail/",

    buildPayload(values) {
      return values;
    },
  });