import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import classeService from "@/services/classe.service";
import type {
  ClasseCreate,
  ClasseUpdate,
} from "@/types/referentiel";

const QUERY_KEY = ["classes"];

export function useClasses(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: [...QUERY_KEY, params],
    queryFn: () => classeService.getClasses(params),
  });
}

export function useClasse(id: number) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],
    queryFn: () => classeService.getClasseById(id),
    enabled: !!id,
  });
}

export function useCreateClasse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ClasseCreate) =>
      classeService.create(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdateClasse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: ClasseUpdate;
    }) => classeService.partialUpdate(id, data),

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

export function useDeleteClasse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      classeService.delete(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}