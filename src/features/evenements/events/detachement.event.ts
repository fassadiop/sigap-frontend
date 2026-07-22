import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import DetachementFields from "@/components/forms/DetachementFields";
import { DetachementSchema } from "@/schemas/detachement.schema";

export const detachementEvent: EventDefinition = createEvent({
    code: "DETACHEMENT",

    title: "DETACHEMENT",

    renderer: DetachementFields,

    schema: DetachementSchema,

    endpoint: "/rh/carriere/detachements/",

    buildPayload(values) {
        return values;
    },
});
