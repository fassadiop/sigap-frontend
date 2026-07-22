import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import FormationFields from "@/components/forms/FormationFields";
import { FormationSchema } from "@/schemas/formation.schema";

export const formationEvent: EventDefinition = createEvent({
    code: "FORMATION",

    title: "FORMATION",

    renderer: FormationFields,

    schema: FormationSchema,

    endpoint: "/rh/formations/",

    buildPayload(values) {
        return values;
    },
});
