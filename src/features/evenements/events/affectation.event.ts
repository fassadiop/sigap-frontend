import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import AffectationFields from "@/components/forms/AffectationFields";
import { AffectationSchema } from "@/schemas/affectation.schema";

export const affectationEvent: EventDefinition = createEvent({
    code: "AFFECTATION",

    title: "AFFECTATION",

    renderer: AffectationFields,

    schema: AffectationSchema,

    endpoint: "/rh/carriere/affectations/",

    buildPayload(values) {
        return values;
    },
});
