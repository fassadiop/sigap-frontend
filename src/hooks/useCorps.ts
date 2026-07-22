// src/hooks/useCorps.ts

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import corpsService from "@/services/corps.service";
import type { CorpsCreate, CorpsUpdate } from "@/types/referentiel";

const QUERY_KEY = ["corps"];

export function useCorps(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: [...QUERY_KEY, params],
    queryFn: () => corpsService.getCorps(params),
  });
}

export function useCorpsById(id: number) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],
    queryFn: () => corpsService.getCorpsById(id),
    enabled: !!id,
  });
}

export function useCreateCorps() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CorpsCreate) => corpsService.create(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdateCorps() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: CorpsUpdate;
    }) => corpsService.partialUpdate(id, data),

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

export function useDeleteCorps() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => corpsService.delete(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}