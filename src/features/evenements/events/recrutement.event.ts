import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import RecrutementFields from "@/components/forms/RecrutementFields";
import { RecrutementSchema } from "@/schemas/recrutement.schema";

export const recrutementEvent: EventDefinition = createEvent({
    code: "RECRUTEMENT",

    title: "RECRUTEMENT",

    renderer: RecrutementFields,

    schema: RecrutementSchema,

    endpoint: "/rh/carriere/recrutements/",

    buildPayload(values) {
        return values;
    },
});
