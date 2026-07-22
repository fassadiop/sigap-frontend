import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import DemissionFields from "@/components/forms/DemissionFields";
import { DemissionSchema } from "@/schemas/demission.schema";

export const demissionEvent: EventDefinition = createEvent({
    code: "DEMISSION",

    title: "DEMISSION",

    renderer: DemissionFields,

    schema: DemissionSchema,

    endpoint: "/rh/carriere/demissions/",

    buildPayload(values) {
        return values;
    },
});
