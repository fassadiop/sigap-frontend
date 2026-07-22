import { api } from "./api";

export interface DashboardKPI {
  agents: number;
  documents: number;
  evenements: number;
  conges: number;
}

export interface DashboardEvenement {
  id: number;
  agent: string;
  type_evenement: string;
  date_effet: string;
  statut: {
    code: string;
    libelle: string;
  };
}

export interface DashboardInterimAlerte {
  id: number;
  agent: string;
  poste: string;
  date_debut: string;
  date_fin: string;
}

export interface DashboardMiseDispositionAlerte {
  id: number;
  agent: string;
  organisme_accueil: string;
  structure: string | null;
  unite: string | null;
  date_debut: string;
  date_fin: string;
}

export interface DashboardDisponibiliteAlerte {
  id: number;
  agent: string;
  motif: string;
  date_debut: string;
  date_fin: string;
}

export interface DashboardCongeAlerte {
  id: number;
  agent: string;
  decision_conge: string;
  date_cessation_service: string;
  date_reprise: string;
}

export interface DashboardDetachementAlerte {
  id: number;
  agent: string;
  organisme_accueil: string;
  structure: string | null;
  unite: string | null;
  date_debut: string;
  date_fin: string;
}

export interface DashboardAlertes {
  interims: DashboardInterimAlerte[];
  mises_disposition: DashboardMiseDispositionAlerte[];
  disponibilites: DashboardDisponibiliteAlerte[];
  conges: DashboardCongeAlerte[];
  detachements: DashboardDetachementAlerte[];
}

export interface DashboardData {
  kpi: DashboardKPI;
  derniers_evenements: DashboardEvenement[];
  alertes: DashboardAlertes;
}

export const DashboardService = {
  async getDashboard(): Promise<DashboardData> {
    const { data } = await api.get<DashboardData>("/rh/dashboard/");
    return data;
  },
};