import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import DecisionCongeFields from "@/components/forms/DecisionCongeFields";
import { DecisionCongeSchema } from "@/schemas/decision-conge.schema";

export const decisioncongeEvent: EventDefinition = createEvent({
    code: "DECISION_CONGE",

    title: "DECISION_CONGE",

    renderer: DecisionCongeFields,

    schema: DecisionCongeSchema,

    endpoint: "/rh/conges/decisions/",

    buildPayload(values) {
        return values;
    },
});
