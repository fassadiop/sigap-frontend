"use client";

import { useQuery } from "@tanstack/react-query";

import { ReferentielService } from "@/services/referentiel.service";

export function usePositionsAdministratives() {
  return useQuery({
    queryKey: ["positions-administratives"],
    queryFn: () =>
      ReferentielService.getPositionsAdministratives(),
  });
}