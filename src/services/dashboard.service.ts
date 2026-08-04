import { api } from "./api";

export interface DashboardKPI {
  agents: number;
  documents: number;
  evenements: number;
  conges: number;
}

export interface DashboardEvenement {
  id: number;
  agent: {
    id: number;
    matricule: string;
    nom: string;
    prenom: string;
  };
  type_evenement: {
    id: number;
    code: string;
    libelle: string;
  };
  date_effet: string;
  statut: {
    id: number;
    code: string;
    libelle: string;
  };
}

export interface DashboardInterimAlerte {
  id: number;
  agent: {
    id: number;
    matricule: string;
    nom: string;
    prenom: string;
  };
  poste: {
    id: number;
    code: string;
    libelle: string;
  };
  date_debut: string;
  date_fin: string;
}

export interface DashboardMiseDispositionAlerte {
  id: number;
  agent: {
    id: number;
    matricule: string;
    nom: string;
    prenom: string;
  };
  organisme_accueil: string;
  structure: {
    id: number;
    code: string;
    libelle: string;
  } | null;
  unite: {
    id: number;
    code: string;
    libelle: string;
  } | null;
  date_debut: string;
  date_fin: string;
}

export interface DashboardDisponibiliteAlerte {
  id: number;
  agent: {
    id: number;
    matricule: string;
    nom: string;
    prenom: string;
  };
  motif: string;
  date_debut: string;
  date_fin: string;
}

export interface DashboardCongeAlerte {
  id: number;
  agent: {
    id: number;
    matricule: string;
    nom: string;
    prenom: string;
  };
  decision_conge: {
    id: number;
    numero_decision: string;
    type_conge: {
      id: number;
      code: string;
      libelle: string;
    };
  };
  date_cessation_service: string;
  date_reprise: string;
}

export interface DashboardDetachementAlerte {
  id: number;
  agent: {
    id: number;
    matricule: string;
    nom: string;
    prenom: string;
  };
  organisme_accueil: string;
  structure: {
    id: number;
    code: string;
    libelle: string;
  } | null;
  unite: {
    id: number;
    code: string;
    libelle: string;
  } | null;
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

export interface DashboardRepartition {
  code: string;
  libelle: string;
  nombre: number;
}

export interface DashboardStatistiques {
  effectifs: {
    total_agents: number;
    agents_actifs: number;
    par_sexe: DashboardRepartition[];
    par_statut: DashboardRepartition[];
    par_position_administrative: DashboardRepartition[];
  };

  repartition_administrative: {
    par_corps: DashboardRepartition[];
    par_grade: DashboardRepartition[];
    par_classe: DashboardRepartition[];
    par_echelon: DashboardRepartition[];
  };

  repartition_organisationnelle: {
    par_ministere: DashboardRepartition[];
    par_structure: DashboardRepartition[];
    par_unite: DashboardRepartition[];
    par_poste: DashboardRepartition[];
  };

  mouvements_carriere: {
    total: number;
    par_type: DashboardRepartition[];
  };

  conges_absences: {
    decisions_conge: {
      total: number;
      par_type: DashboardRepartition[];
    };
    conges: {
      total: number;
      par_type: DashboardRepartition[];
    };
    absences: {
      total: number;
      par_type: DashboardRepartition[];
    };
  };
}

export interface DashboardData {
  kpi: DashboardKPI;
  statistiques: DashboardStatistiques;
  derniers_evenements: DashboardEvenement[];
  alertes: DashboardAlertes;
}

export const DashboardService = {
  async getDashboard(): Promise<DashboardData> {
    const { data } = await api.get<DashboardData>("/rh/dashboard/");
    return data;
  },
};