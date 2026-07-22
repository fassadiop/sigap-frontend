import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import DisponibiliteFields from "@/components/forms/DisponibiliteFields";
import { DisponibiliteSchema } from "@/schemas/disponibilite.schema";

export const disponibiliteEvent: EventDefinition = createEvent({
    code: "DISPONIBILITE",

    title: "DISPONIBILITE",

    renderer: DisponibiliteFields,

    schema: DisponibiliteSchema,

    endpoint: "/rh/carriere/disponibilites/",

    buildPayload(values) {
        return values;
    },
});
