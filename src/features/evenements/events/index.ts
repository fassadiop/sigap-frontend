// src/features/evenements/events/index.ts

import { eventRegistry } from "../registry/event.registry";

import { recrutementEvent } from "./recrutement.event";
import { titularisationEvent } from "./titularisation.event";
import { reclassementEvent } from "./reclassement.event";
import { nominationEvent } from "./nomination.event";
import { affectationEvent } from "./affectation.event";
import { mutationEvent } from "./mutation.event";
import { interimEvent } from "./interim.event";
import { fininterimEvent } from "./fin-interim.event";
import { misedispositionEvent } from "./mise-disposition.event";
import { detachementEvent } from "./detachement.event";
import { formationEvent } from "./formation.event";
import { disponibiliteEvent } from "./disponibilite.event";
import { missionEvent } from "./mission.event";
import { decisioncongeEvent } from "./decision-conge.event";
import { congeEvent } from "./conge.event";
import { congeMaladieEvent } from "./conge-maladie.event";
import { congeMaterniteEvent } from "./conge-maternite.event";
import { absenceEvent } from "./absence.event";
import { sanctionEvent } from "./sanction.event";
import { decorationEvent } from "./decoration.event";
import { demissionEvent } from "./demission.event";
import { retraiteEvent } from "./retraite.event";
import { radiationEvent } from "./radiation.event";
import { inaptitudeMedicaleEvent } from "./inaptitude-medicale.event";
import { restrictionMedicaleEvent } from "./restriction-medicale.event";
import { repriseServiceEvent } from "./reprise-service.event";
import { accidentTravailEvent } from "./accident-travail.event";

[
  recrutementEvent,
  inaptitudeMedicaleEvent,
  accidentTravailEvent,
  restrictionMedicaleEvent,
  repriseServiceEvent,
  titularisationEvent,
  reclassementEvent,
  nominationEvent,
  affectationEvent,
  mutationEvent,
  interimEvent,
  fininterimEvent,
  misedispositionEvent,
  detachementEvent,
  formationEvent,
  disponibiliteEvent,
  missionEvent,
  decisioncongeEvent,
  congeEvent,
  congeMaladieEvent,
  congeMaterniteEvent,
  absenceEvent,
  sanctionEvent,
  decorationEvent,
  demissionEvent,
  retraiteEvent,
  radiationEvent,
].forEach(eventRegistry.register.bind(eventRegistry));

export { eventRegistry };