import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import AffectationFields from "@/components/forms/AffectationFields";
import { affectationSchema } from "@/schemas/affectation.schema";

export const affectationEvent: EventDefinition = createEvent({
    code: "AFFECTATION",

    title: "AFFECTATION",

    renderer: AffectationFields,

    schema: affectationSchema,

    endpoint: "/rh/carriere/affectations/",

    buildPayload(values) {
        return values;
    },
});
