import { useQuery } from "@tanstack/react-query";
import { TypeDocument } from "@/types/referentiel";

import { ReferentielService } from "@/services/referentiel.service";

export function useDocumentFormReferentiels() {
  const {
  data: typesDocuments = [],
  isLoading,
  isError,
} = useQuery<TypeDocument[]>({
  queryKey: ["types-documents"],
  queryFn: () => ReferentielService.getTypesDocuments(),
});

  return {
    typesDocuments,
    isLoading,
    isError,
  };
}