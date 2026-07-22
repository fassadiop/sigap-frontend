import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import uniteService from "@/services/unite.service";
import type {
  UniteCreate,
  UniteUpdate,
} from "@/types/referentiel";

const QUERY_KEY = ["unites"];

export function useUnites(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: [...QUERY_KEY, params],
    queryFn: () => uniteService.getUnites(params),
  });
}

export function useUnite(id: number) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],
    queryFn: () => uniteService.getUniteById(id),
    enabled: !!id,
  });
}

export function useCreateUnite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UniteCreate) =>
      uniteService.create(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdateUnite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: UniteUpdate;
    }) => uniteService.partialUpdate(id, data),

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

export function useDeleteUnite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      uniteService.delete(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}