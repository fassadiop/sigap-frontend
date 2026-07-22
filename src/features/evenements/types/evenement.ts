// src/features/evenements/types/evenement.ts

export interface Evenement {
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

  statut: {
    id: number;
    code: string;
    libelle: string;
  };

  position_administrative: {
    id: number;
    code: string;
    libelle: string;
  } | null;

  date_effet: string;
  date_fin: string | null;

  reference_acte: string;
  objet: string;
  description: string;
  observation: string;

  actif: boolean;

  created_at: string;
  updated_at: string;
}

export interface EvenementCreate {
  agent: number;
  type_evenement: number;
  statut: number;
  position_administrative: number | null;

  date_effet: string;
  date_fin?: string | null;

  reference_acte?: string;
  objet: string;
  description?: string;
  observation?: string;

  actif?: boolean;
}

export interface EvenementUpdate extends Partial<EvenementCreate> {}