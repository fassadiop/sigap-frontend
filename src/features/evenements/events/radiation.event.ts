import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import RadiationFields from "@/components/forms/RadiationFields";
import { RadiationSchema } from "@/schemas/radiation.schema";

export const radiationEvent: EventDefinition = createEvent({
    code: "RADIATION",

    title: "RADIATION",

    renderer: RadiationFields,

    schema: RadiationSchema,

    endpoint: "/rh/radiations/",

    buildPayload(values) {
        return values;
    },
});
