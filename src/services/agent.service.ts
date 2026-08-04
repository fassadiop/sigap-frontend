// src/services/agent.services.ts

import { api } from "./api";

export interface Agent {
  id: number;
  matricule: string;
  numero_solde: string;
  nom: string;
  prenom: string;
  sexe: number;
  date_naissance: string;
  lieu_naissance: string;
  nationalite: number;
  statut: number;
  telephone: string;
  email: string;
  adresse: string;
  etat_civil: number;
  date_recrutement: string;
  photo: string | null;
  nom_jeune_fille: string;
  actif: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateAgentPayload {
  matricule?: string;
  numero_solde?: string;

  nom: string;
  prenom: string;

  sexe: number;

  date_naissance: string;
  lieu_naissance: string;

  nationalite: number;
  statut: number;

  telephone?: string;
  email?: string;
  adresse?: string;

  etat_civil: number;

  date_recrutement: string;

  nom_jeune_fille?: string;

  photo?: File | null;
}

export type UpdateAgentPayload = Partial<CreateAgentPayload>;

export interface AgentListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Agent[];
}

export interface ReferentielSimple {
  id: number;
  code: string;
  libelle: string;
}

export interface Corps {
  id: number;
  code: string;
  libelle: string;
}

export interface Grade {
  id: number;
  code: string;
  libelle: string;
}

export interface Classe {
  id: number;
  code: string;
  libelle: string;
}

export interface Echelon {
  id: number;
  code: string;
  libelle: string;
  indice: number;
}

export interface SituationAdministrative {
  id: number;
  corps: Corps | null;
  grade: Grade | null;
  classe: Classe | null;
  echelon: Echelon | null;
  position_administrative: ReferentielSimple | null;
  date_effet: string;
  date_fin: string | null;
  evenement: number | null;
  actif: boolean;
}

export interface EvenementCarriereCV {
  id: number;

  type_evenement: ReferentielSimple;

  statut: ReferentielSimple | null;

  position_administrative: ReferentielSimple | null;

  date_effet: string;
  date_fin: string | null;

  reference_acte: string;
  objet: string;
  description: string;
  observation: string;
}

export interface AgentCV {
  agent: Agent;
  situation_administrative: SituationAdministrative | null;
  affectation: AffectationCV | null;
  occupation: OccupationCV | null;
  evenements: EvenementCarriereCV[];
}

export interface StructureCV {
  id: number;
  code: string;
  nom: string;
  sigle: string;
}

export interface UniteCV {
  id: number;
  code: string;
  sigle: string;
  nom: string;
}

export interface PosteCV {
  id: number;
  code: string;
  libelle: string;
  description: string;
  est_responsable: boolean;
  est_budgetise: boolean;
}

export interface AffectationCV {
  id: number;
  structure: StructureCV | null;
  unite: UniteCV | null;
  poste: PosteCV | null;
  date_fin: string | null;
  date_prise_service: string | null;
  observation: string;
  actif: boolean;
}

export interface OccupationCV {
  id: number;
  poste: PosteCV;
  date_debut: string;
  date_fin: string | null;
  est_interim: boolean;
  actif: boolean;
}

export interface TypeCongeAgent {
  id: number;
  code: string;
  libelle: string;
}

export interface PeriodeCongeAgent {
  id: number;
  date_cessation_service: string;
  date_reprise: string;
  nombre_jours: number;
  numero_tranche: number;
  est_fractionnement: boolean;
}

export interface MouvementCongeAgent {
  id: number;
  type_mouvement: string;
  sens: number;
  nombre_jours: number;
  impact: number;
  date_mouvement: string;
  observation: string | null;
}

export interface CompteurCongeAgent {
  id: number;
  jours_credites: number;
  jours_debites: number;
  reliquat: number;
  est_solde: boolean;
}

export interface DecisionCongeAgent {
  id: number;
  type_conge: TypeCongeAgent;
  date_decision: string | null;
  date_effet: string;
  nombre_jours_accordes: number;
  nombre_jours_consommes: number;
  reliquat_decision: number;
  est_soldee: boolean;
  compteur: CompteurCongeAgent | null;
  conges: PeriodeCongeAgent[];
  mouvements: MouvementCongeAgent[];
}

export interface AgentCongesResponse {
  agent_id: number;
  decisions: DecisionCongeAgent[];
}

export interface TypeAbsenceAgent {
  id: number;
  code: string;
  libelle: string;
}

export interface AbsenceAgent {
  id: number;
  type_absence: TypeAbsenceAgent;
  date_debut: string;
  date_fin: string;
  nombre_jours: number;
  jours_deductibles: number;
  motif: string;
  date_effet: string;
}

export interface AgentAbsencesResponse {
  agent_id: number;
  nombre_absences: number;
  total_jours_absence: number;
  total_jours_deductibles: number;
  absences: AbsenceAgent[];
}

export interface TypeDocumentAgent {
  id: number;
  code: string;
  libelle: string;
}

export interface StructureEmettriceDocument {
  id: number;
  nom: string;
}

export interface EvenementDocument {
  id: number;
  date_effet: string;
}

export interface DocumentPersonnelAgent {
  id: number;
  type_document: TypeDocumentAgent;
  numero_document: string;
  date_document: string | null;
  date_expiration: string | null;

  fichier: string | null;
  nom_fichier: string;
  extension: string;
  taille: number;
  mime_type: string;
  description: string;

  est_verifie: boolean;
  date_verification: string | null;

  est_expire: boolean;
  expire_bientot: boolean;
}

export interface DocumentAdministratifAgent {
  id: number;
  type_document: TypeDocumentAgent;
  numero_document: string;
  date_document: string;
  signataire: string;

  structure_emettrice: StructureEmettriceDocument;

  evenement: EvenementDocument;

  fichier: string | null;
  nom_fichier: string;
  extension: string;
  taille: number;
  mime_type: string;
  description: string;
}

export type AgentDocument =
  | DocumentPersonnelAgent
  | DocumentAdministratifAgent;

export interface SyntheseDocumentsAgent {
  total_documents: number;
  documents_personnels: number;
  documents_administratifs: number;
  documents_a_verifier: number;
  documents_expires: number;
  documents_expirant_bientot: number;
}

export interface AgentDocumentsResponse {
  agent_id: number;

  synthese: SyntheseDocumentsAgent;

  documents_personnels: DocumentPersonnelAgent[];

  documents_administratifs: DocumentAdministratifAgent[];
}

export interface EtatMedical {
  statut:
    | "NORMAL"
    | "RESTRICTION_ACTIVE"
    | "INAPTITUDE_ACTIVE";

  evenement: EvenementCarriereCV | null;
}

export interface ResumeMedical {
  nombre_evenements: number;
  nombre_documents: number;

  dernier_conge_maladie: EvenementCarriereCV | null;
  derniere_restriction: EvenementCarriereCV | null;
  derniere_inaptitude: EvenementCarriereCV | null;
  dernier_accident: EvenementCarriereCV | null;

  etat_medical: EtatMedical;
}

export interface HistoriqueMedical {
  evenement: EvenementCarriereCV;
  documents: DocumentAdministratifAgent[];
}

export interface DossierMedicalResponse {
  agent: Agent;

  resume: ResumeMedical;

  historique: HistoriqueMedical[];
}

export function getAgentLabel(agent: Agent) {
  return `${agent.matricule || agent.numero_solde} - ${agent.prenom} ${agent.nom}`;
}

function buildAgentFormData(
  payload: CreateAgentPayload | UpdateAgentPayload
): FormData {
  const formData = new FormData();

  Object.entries(payload).forEach(([key, value]) => {
    if (
      value === undefined ||
      value === null ||
      value === ""
    ) {
      return;
    }

    if (key === "photo") {
      if (value instanceof File) {
        formData.append("photo", value);
      }
      return;
    }

    formData.append(key, String(value));
  });

  // ===== DEBUG =====
  console.log("=== FormData ===");
  for (const [key, value] of formData.entries()) {
    console.log(key, value, value instanceof File);
  }
  console.log("================");
  // =================

  return formData;
}

export const AgentService = {
  async getAgents(
    search = "",
    page = 1,
    pageSize?: number
  ): Promise<AgentListResponse> {
    const { data } =
      await api.get<AgentListResponse>(
        "/rh/agents/",
        {
          params: {
            search: search || undefined,
            page,
            page_size: pageSize,
          },
        }
      );

    return data;
  },

  async getAgent(
    agentId: number
  ): Promise<Agent> {
    const { data } = await api.get<Agent>(
      `/rh/agents/${agentId}/`
    );

    return {
      ...data,
      date_naissance: toInputDate(data.date_naissance),
      date_recrutement: toInputDate(data.date_recrutement),
    };
  },

  async createAgent(
    payload: CreateAgentPayload
  ): Promise<Agent> {
    const formData = buildAgentFormData(payload);

    const { data } = await api.post<Agent>(
      "/rh/agents/",
      formData
    );

    return data;
  },

  async updateAgent(
    agentId: number,
    payload: UpdateAgentPayload
  ): Promise<Agent> {
    const formData = buildAgentFormData(payload);

    const { data } = await api.patch<Agent>(
      `/rh/agents/${agentId}/`,
      formData
    );

    return data;
  },

  async getCV(agentId: number): Promise<AgentCV> {
    const { data } = await api.get<AgentCV>(
      `/rh/cv-carriere/${agentId}/`
    );

    return data;
  },

  async getConges(
    agentId: number
    ): Promise<AgentCongesResponse> {
    const { data } = await api.get<AgentCongesResponse>(
        `/rh/conges-agent/${agentId}/`
    );

    return data;
  },

  async getAbsences(
    agentId: number
    ): Promise<AgentAbsencesResponse> {
    const { data } = await api.get<AgentAbsencesResponse>(
        `/rh/absences-agent/${agentId}/`
    );

    return data;
  },

  async getDocuments(
    agentId: number
    ): Promise<AgentDocumentsResponse> {
    const { data } = await api.get<AgentDocumentsResponse>(
        `/rh/documents-agent/${agentId}/`
    );

    return data;
  },

  async searchAgents(
    search: string
  ): Promise<Agent[]> {
    const { data } = await api.get<AgentListResponse>(
      "/rh/agents/",
      {
        params: {
          search,
        },
      }
    );

    return data.results;
  },

  async getDossierMedical(
    agentId: number
  ): Promise<DossierMedicalResponse> {
    const { data } =
      await api.get<DossierMedicalResponse>(
        `/rh/agents/${agentId}/dossier-medical/`
      );

    return data;
  },
};

function toInputDate(value?: string) {
  if (!value) return "";

  const [day, month, year] = value.split("/");

  return `${year}-${month}-${day}`;
}