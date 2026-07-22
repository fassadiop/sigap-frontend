"use client";

import { useQuery } from "@tanstack/react-query";

import { ReferentielService } from "@/services/referentiel.service";

export function useStatutsAgents() {
  return useQuery({
    queryKey: ["statuts-agents"],
    queryFn: () =>
      ReferentielService.getStatutsAgents(),
  });
}