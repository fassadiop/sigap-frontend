import { useQuery } from "@tanstack/react-query";

import { ReferentielService } from "@/services/referentiel.service";

export function useAgentFormReferentiels() {
  const nationalitesQuery = useQuery({
    queryKey: ["referentiels", "nationalites"],
    queryFn: ReferentielService.getNationalites,
  });

  const statutsQuery = useQuery({
    queryKey: ["referentiels", "statuts-agents"],
    queryFn: ReferentielService.getStatutsAgents,
  });

  const etatsCivilsQuery = useQuery({
    queryKey: ["referentiels", "etats-civils"],
    queryFn: ReferentielService.getEtatsCivils,
  });

  return {
    nationalites:
      nationalitesQuery.data ?? [],

    statuts:
      statutsQuery.data ?? [],

    etatsCivils:
      etatsCivilsQuery.data ?? [],

    isLoading:
      nationalitesQuery.isLoading ||
      statutsQuery.isLoading ||
      etatsCivilsQuery.isLoading,

    isError:
      nationalitesQuery.isError ||
      statutsQuery.isError ||
      etatsCivilsQuery.isError,
  };
}