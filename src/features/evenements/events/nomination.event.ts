import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import NominationFields from "@/components/forms/NominationFields";
import { NominationSchema } from "@/schemas/nomination.schema";

export const nominationEvent: EventDefinition = createEvent({
    code: "NOMINATION",

    title: "NOMINATION",

    renderer: NominationFields,

    schema: NominationSchema,

    endpoint: "/rh/carriere/nominations/",

    buildPayload(values) {
        return values;
    },
});
