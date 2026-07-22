import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import MiseDispositionFields from "@/components/forms/MiseDispositionFields";
import { MiseDispositionSchema } from "@/schemas/mise-disposition.schema";

export const misedispositionEvent: EventDefinition = createEvent({
    code: "MISE_DISPOSITION",

    title: "MISE_DISPOSITION",

    renderer: MiseDispositionFields,

    schema: MiseDispositionSchema,

    endpoint: "/rh/mises-disposition/",

    buildPayload(values) {
        return values;
    },
});
