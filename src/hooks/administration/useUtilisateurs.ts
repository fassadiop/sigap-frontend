/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/hooks/administration/useUtilisateurs.ts

Description :
    Hooks React Query des utilisateurs.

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

import { UtilisateurService } from "@/services/administration/utilisateur.service";

import {
    UtilisateurCreate,
    UtilisateurUpdate,
} from "@/types/administration/utilisateur";


const QUERY_KEY = ["utilisateurs"];


export function useUtilisateurs(
    params?: Record<string, unknown>,
) {
    return useQuery({
        queryKey: [...QUERY_KEY, params],
        queryFn: () =>
            UtilisateurService.getAll(params),
    });
}


export function useUtilisateur(
    id: number,
) {
    return useQuery({
        queryKey: [...QUERY_KEY, id],
        queryFn: () =>
            UtilisateurService.getById(id),
        enabled: !!id,
    });
}


export function useCreateUtilisateur() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (
            data: UtilisateurCreate,
        ) =>
            UtilisateurService.create(data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY,
            });
        },
    });

}


export function useUpdateUtilisateur() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: UtilisateurUpdate;
        }) =>
            UtilisateurService.update(
                id,
                data,
            ),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY,
            });
        },
    });

}


export function useDeleteUtilisateur() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (
            id: number,
        ) =>
            UtilisateurService.delete(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY,
            });
        },
    });

}


export function useResetPasswordUtilisateur() {

    return useMutation({

        mutationFn: (
            id: number,
        ) =>
            UtilisateurService.reinitialiserMotDePasse(
                id,
            ),

    });

}


export function useChangerStatutUtilisateur() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (
            id: number,
        ) =>
            UtilisateurService.changerStatut(
                id,
            ),

        onSuccess: (_, id) => {

            queryClient.invalidateQueries({
                queryKey: QUERY_KEY,
            });

            queryClient.invalidateQueries({
                queryKey: [...QUERY_KEY, id],
            });

        },

    });

}