"use client";

import { useQuery } from "@tanstack/react-query";

import { TypeCongeService } from "@/services/typeCongeService";

export function useTypeConges() {
  return useQuery({
    queryKey: ["types-conges"],
    queryFn: () => TypeCongeService.list(),
  });
}