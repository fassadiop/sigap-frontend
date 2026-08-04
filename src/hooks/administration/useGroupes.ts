/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/hooks/administration/useGroupes.ts

Description :
    Hooks React Query des groupes.

Auteur : SGCP
Version : 1.0
==========================================================
*/

"use client";

import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { GroupeService } from "@/services/administration/groupe.service";

import type {
    GroupeCreate,
    GroupeUpdate,
} from "@/types/administration/groupe";

const QUERY_KEY = ["groupes"];

export function useGroupes(
    params?: Record<string, unknown>,
) {

    return useQuery({

        queryKey: [
            ...QUERY_KEY,
            params,
        ],

        queryFn: () =>
            GroupeService.getAll(
                params,
            ),

    });

}

export function useGroupe(
    id: number,
) {

    return useQuery({

        queryKey: [
            ...QUERY_KEY,
            id,
        ],

        queryFn: () =>
            GroupeService.getById(
                id,
            ),

        enabled: !!id,

    });

}

export function useCreateGroupe() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (
            data: GroupeCreate,
        ) =>
            GroupeService.create(
                data,
            ),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: QUERY_KEY,
            });

        },

    });

}

export function useUpdateGroupe() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: GroupeUpdate;
        }) =>
            GroupeService.update(
                id,
                data,
            ),

        onSuccess: (_, variables) => {

            queryClient.invalidateQueries({
                queryKey: QUERY_KEY,
            });

            queryClient.invalidateQueries({
                queryKey: [
                    ...QUERY_KEY,
                    variables.id,
                ],
            });

        },

    });

}

export function useDeleteGroupe() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (
            id: number,
        ) =>
            GroupeService.delete(
                id,
            ),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: QUERY_KEY,
            });

        },

    });

}