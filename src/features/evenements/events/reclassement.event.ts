import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import ReclassementFields from "@/components/forms/ReclassementFields";
import { ReclassementSchema } from "@/schemas/reclassement.schema";

export const reclassementEvent: EventDefinition = createEvent({
    code: "RECLASSEMENT",

    title: "RECLASSEMENT",

    renderer: ReclassementFields,

    schema: ReclassementSchema,

    endpoint: "/rh/carriere/reclassements/",

    buildPayload(values) {
        return values;
    },
});
