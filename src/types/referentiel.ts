// src/types/referentiel.ts

export interface TypeDocument {
  id: number;
  code: string;
  libelle: string;
}

export interface Corps {
  id: number;
  code: string;
  libelle: string;
}

export interface CorpsCreate {
  code: string;
  libelle: string;
}

export interface CorpsUpdate extends Partial<CorpsCreate> {}

export interface Grade {
  id: number;
  code: string;
  libelle: string;
}

export interface GradeCreate {
  code: string;
  libelle: string;
  corps: number;
}

export interface GradeUpdate extends Partial<GradeCreate> {}

export interface Classe {
  id: number;
  code: string;
  libelle: string;
}

export interface ClasseCreate {
  code: string;
  libelle: string;
  grade: number;
}

export interface ClasseUpdate extends Partial<ClasseCreate> {}

export interface Echelon {
  id: number;
  code: string;
  libelle: string;
}

export interface EchelonCreate {
  code: string;
  libelle: string;
  classe: number;
}

export interface EchelonUpdate extends Partial<EchelonCreate> {}

export interface StructureParent {
  id: number;
  code: string;
  sigle: string;
  nom: string;
}

export interface UniteParent {
  id: number;
  code: string;
  sigle: string;
  nom: string;
}

export interface Hierarchie {
  id: number;
  code: string;
  libelle: string;
  abreviation: string;
  actif: boolean;
  created_at: string;
  updated_at: string;
}

export interface HierarchieCreate {
  code: string;
  libelle: string;
  abreviation: string;
  ordre: number;
}

export interface HierarchieUpdate
  extends Partial<HierarchieCreate> {}

export interface TypeStructure {
  id: number;
  code: string;
  libelle: string;
  description: string;
  actif: boolean;
  created_at: string;
  updated_at: string;
}

export interface TypeStructureCreate {
  code: string;
  libelle: string;
  description?: string;
  actif?: boolean;
}

export interface TypeStructureUpdate
  extends Partial<TypeStructureCreate> {}

export interface Structure {
  id: number;
  type_structure: TypeStructure;
  parent: StructureParent | null;
  code: string;
  nom: string;
  sigle: string;
  telephone: string;
  email: string;
  adresse: string;
  site_web: string;
  date_creation: string | null;
  actif: boolean;
  created_at: string;
  updated_at: string;
}

export interface StructureCreate {
  type_structure: number;
  parent?: number | null;

  code: string;
  nom: string;
  sigle: string;

  telephone?: string;
  email?: string;
  adresse?: string;
  site_web?: string;

  date_creation?: string | null;

  actif?: boolean;
}


export interface StructureUpdate
  extends Partial<StructureCreate> {}



export interface TypeUniteOrganisationnelle {
  id: number;
  code: string;
  libelle: string;
  description: string;
  actif: boolean;
  created_at: string;
  updated_at: string;
}

export interface TypeUniteOrganisationnelleCreate {
  code: string;
  libelle: string;
  description: string;
  actif: boolean;
}

export interface TypeUniteOrganisationnelleUpdate
  extends Partial<TypeUniteOrganisationnelleCreate> {}

export interface Unite {
  id: number;
  structure: Structure;
  parent: UniteParent | null;
  type_unite: TypeUniteOrganisationnelle;
  code: string;
  sigle: string;
  nom: string;
  ordre: number;
  responsable: string | null;
  actif: boolean;
  created_at: string;
  updated_at: string;
}

export interface UniteCreate {
  structure: number;
  parent?: number | null;
  type_unite: number;
  code: string;
  sigle: string;
  nom: string;
  ordre: number;
  responsable?: number | null;
  actif?: boolean;
}

export interface UniteUpdate
  extends Partial<UniteCreate> {}

export interface Poste {
  id: number;
  structure: Structure;
  unite: Unite | null;
  code: string;
  libelle: string;
  description: string;
  hierarchie_minimale: Hierarchie | null;
  est_responsable: boolean;
  est_budgetise: boolean;
  actif: boolean;
  created_at: string;
  updated_at: string;
}

export interface PosteCreate {
  structure: number;
  unite?: number | null;
  code: string;
  libelle: string;
  description: string;
  hierarchie_minimale?: number | null;
  est_responsable: boolean;
  est_budgetise: boolean;
  actif?: boolean;
}

export interface PosteUpdate
  extends Partial<PosteCreate> {}