// src/hooks/useStructure.ts

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import structureService from "@/services/structure.service";
import type {
  StructureCreate,
  StructureUpdate,
} from "@/types/referentiel";

const QUERY_KEY = ["structures"];

export function useStructures(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: [...QUERY_KEY, params],
    queryFn: () => structureService.getStructures(params),
  });
}

export function useStructure(id: number) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],
    queryFn: () => structureService.getStructureById(id),
    enabled: !!id,
  });
}

export function useCreateStructure() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: StructureCreate) =>
      structureService.create(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdateStructure() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: StructureUpdate;
    }) => structureService.partialUpdate(id, data),

    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });

      await queryClient.invalidateQueries({
        queryKey: [...QUERY_KEY, variables.id],
      });
    },
  });
}

export function useDeleteStructure() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      structureService.delete(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}