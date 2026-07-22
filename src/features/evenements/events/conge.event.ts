import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import CongeFields from "@/components/forms/CongeFields";
import { CongeSchema } from "@/schemas/conge.schema";

export const congeEvent: EventDefinition = createEvent({
    code: "CONGE",

    title: "CONGE",

    renderer: CongeFields,

    schema: CongeSchema,

    endpoint: "/rh/conges/",

    buildPayload(values) {
        return values;
    },
});
