import { useQuery } from "@tanstack/react-query";

import { ReferentielService } from "@/services/referentiel.service";

export function useTypesDocuments() {
  return useQuery({
    queryKey: ["types-documents"],

    queryFn: () =>
      ReferentielService.getTypesDocuments(),
  });
}