import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import typeUniteService from "@/services/typeUnite.service";

import type {
  TypeUniteOrganisationnelleCreate,
  TypeUniteOrganisationnelleUpdate,
} from "@/types/referentiel";

const QUERY_KEY = ["types-unites"];

export function useTypeUnites(
  params?: Record<string, unknown>
) {
  return useQuery({
    queryKey: [...QUERY_KEY, params],

    queryFn: () =>
      typeUniteService.getTypeUnites(params),
  });
}

export function useTypeUnite(id: number) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],

    queryFn: () =>
      typeUniteService.getTypeUniteById(id),

    enabled: !!id,
  });
}

export function useCreateTypeUnite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (
      data: TypeUniteOrganisationnelleCreate
    ) => typeUniteService.create(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdateTypeUnite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: TypeUniteOrganisationnelleUpdate;
    }) =>
      typeUniteService.partialUpdate(id, data),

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

export function useDeleteTypeUnite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      typeUniteService.delete(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}