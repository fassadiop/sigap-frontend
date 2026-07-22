import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import SanctionFields from "@/components/forms/SanctionFields";
import { SanctionSchema} from "@/schemas/sanction.schema";

export const sanctionEvent: EventDefinition = createEvent({
    code: "SANCTION",

    title: "SANCTION",

    renderer: SanctionFields,

    schema: SanctionSchema,

    endpoint: "/rh/sanctions/",

    buildPayload(values) {
        return values;
    },
});
