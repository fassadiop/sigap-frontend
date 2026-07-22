import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import DecorationFields from "@/components/forms/DecorationFields";
import { DecorationSchema } from "@/schemas/decoration.schema";

export const decorationEvent: EventDefinition = createEvent({
    code: "DECORATION",

    title: "DECORATION",

    renderer: DecorationFields,

    schema: DecorationSchema,

    endpoint: "/rh/decorations/",

    buildPayload(values) {
        return values;
    },
});
