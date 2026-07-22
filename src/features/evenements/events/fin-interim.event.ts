import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import FinInterimFields from "@/components/forms/FinInterimFields";
import { FinInterimSchema } from "@/schemas/fin-interim.schema";

export const fininterimEvent: EventDefinition = createEvent({
    code: "FIN_INTERIM",

    title: "FIN_INTERIM",

    renderer: FinInterimFields,

    schema: FinInterimSchema,

    endpoint: "/rh/fins-interim/",

    buildPayload(values) {
        return values;
    },
});
