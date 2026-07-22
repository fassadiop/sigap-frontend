import { createEvent } from "../utils/create-event";
import type { EventDefinition } from "../types/event-definition";

import MissionFields from "@/components/forms/MissionFields";
import { MissionSchema } from "@/schemas/mission.schema";

export const missionEvent: EventDefinition = createEvent({
    code: "MISSION",

    title: "MISSION",

    renderer: MissionFields,

    schema: MissionSchema,

    endpoint: "/rh/missions/",

    buildPayload(values) {
        return values;
    },
});
