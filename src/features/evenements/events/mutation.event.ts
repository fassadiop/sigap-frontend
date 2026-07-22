import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import MutationFields from "@/components/forms/MutationFields";
import { MutationSchema } from "@/schemas/mutation.schema";

export const mutationEvent: EventDefinition = createEvent({
    code: "MUTATION",

    title: "MUTATION",

    renderer: MutationFields,

    schema: MutationSchema,

    endpoint: "/rh/carriere/mutations/",

    buildPayload(values) {
        return values;
    },
});
