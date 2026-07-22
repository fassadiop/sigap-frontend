import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import AbsenceFields from "@/components/forms/AbsenceFields";
import { absenceSchema } from "@/schemas/absence.schema";

export const absenceEvent: EventDefinition = createEvent({
    code: "ABSENCE",

    title: "ABSENCE",

    renderer: AbsenceFields,

    schema: absenceSchema,

    endpoint: "/rh/absences/",

    buildPayload(values) {
        return values;
    },
});
