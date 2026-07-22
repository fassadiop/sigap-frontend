import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import RetraiteFields from "@/components/forms/RetraiteFields";
import { RetraiteSchema } from "@/schemas/retraite.schema";

export const retraiteEvent: EventDefinition = createEvent({
    code: "RETRAITE",

    title: "RETRAITE",

    renderer: RetraiteFields,

    schema: RetraiteSchema,

    endpoint: "/rh/carriere/retraites/",

    buildPayload(values) {
        return values;
    },
});
