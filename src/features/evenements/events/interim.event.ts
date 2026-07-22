import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import InterimFields from "@/components/forms/InterimFields";
import { InterimSchema } from "@/schemas/interim.schema";

export const interimEvent: EventDefinition = createEvent({
    code: "INTERIM",

    title: "INTERIM",

    renderer: InterimFields,

    schema: InterimSchema,

    endpoint: "/rh/interims/",

    buildPayload(values) {
        return values;
    },
});
