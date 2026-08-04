import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import AbsenceFields from "@/components/forms/AbsenceFields";
import { AbsenceSchema } from "@/schemas/absence.schema";

export const absenceEvent: EventDefinition = createEvent({
    code: "ABSENCE",

    title: "ABSENCE",

    renderer: AbsenceFields,

    schema: AbsenceSchema,

    endpoint: "/rh/absences/",

    buildPayload(values) {
        return values;
    },
});
