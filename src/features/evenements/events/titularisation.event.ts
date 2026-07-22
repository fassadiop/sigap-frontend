import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import TitularisationFields from "@/components/forms/TitularisationFields";
import { TitularisationSchema } from "@/schemas/titularisation.schema";

export const titularisationEvent: EventDefinition = createEvent({
    code: "TITULARISATION",

    title: "TITULARISATION",

    renderer: TitularisationFields,

    schema: TitularisationSchema,

    endpoint: "/rh/carriere/titularisations/",

    buildPayload(values) {
        return values;
    },
});
