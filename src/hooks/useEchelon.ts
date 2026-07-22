import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import echelonService from "@/services/echelon.service";
import type {
  EchelonCreate,
  EchelonUpdate,
} from "@/types/referentiel";

const QUERY_KEY = ["echelons"];

export function useEchelons(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: [...QUERY_KEY, params],
    queryFn: () => echelonService.getEchelons(params),
  });
}

export function useEchelon(id: number) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],
    queryFn: () => echelonService.getEchelonById(id),
    enabled: !!id,
  });
}

export function useCreateEchelon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: EchelonCreate) =>
      echelonService.create(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdateEchelon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: EchelonUpdate;
    }) => echelonService.partialUpdate(id, data),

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

export function useDeleteEchelon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      echelonService.delete(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}