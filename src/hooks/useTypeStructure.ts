import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import typeStructureService from "@/services/typeStructure.service";

import type {
  TypeStructureCreate,
  TypeStructureUpdate,
} from "@/types/referentiel";

const QUERY_KEY = ["types-structures"];

export function useTypeStructures(
  params?: Record<string, unknown>
) {
  return useQuery({
    queryKey: [...QUERY_KEY, params],

    queryFn: () =>
      typeStructureService.getTypeStructures(params),
  });
}

export function useTypeStructure(id: number) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],

    queryFn: () =>
      typeStructureService.getTypeStructureById(id),

    enabled: !!id,
  });
}

export function useCreateTypeStructure() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TypeStructureCreate) =>
      typeStructureService.create(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdateTypeStructure() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: TypeStructureUpdate;
    }) =>
      typeStructureService.partialUpdate(
        id,
        data
      ),

    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });

      await queryClient.invalidateQueries({
        queryKey: [
          ...QUERY_KEY,
          variables.id,
        ],
      });
    },
  });
}

export function useDeleteTypeStructure() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      typeStructureService.delete(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}