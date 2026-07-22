"use client";

import { useQuery } from "@tanstack/react-query";

import { TypeAbsenceService } from "@/services/typeAbsenceService";

export function useTypeAbsences() {
  return useQuery({
    queryKey: ["types-absences"],
    queryFn: () => TypeAbsenceService.list(),
  });
}