export interface TypeInaptitudeMedicale {
  id: number;
  code: string;
  libelle: string;
  description: string | null;
  actif: boolean;
}