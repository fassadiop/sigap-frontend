import type { EvenementPayload } from "./evenement";

export interface MissionData {
  destination: string;
  objet_mission: string;
  date_depart: string;
  date_retour: string;
  moyen_transport?: string;
  observations?: string;
}

export interface MissionPayload extends EvenementPayload {
  mission: MissionData;
}