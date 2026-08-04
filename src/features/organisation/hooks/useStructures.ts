// src/features/organisation/hooks/useStructures.ts

import { useQuery } from "@tanstack/react-query";

import StructureService from "@/services/structure.service";

export function useStructures() {
  return useQuery({
    queryKey: ["structures"],

    queryFn: async () => {
      const data =
        await StructureService.getStructures({
          page_size: 1000,
        });

      return data.results;
    },
  });
}