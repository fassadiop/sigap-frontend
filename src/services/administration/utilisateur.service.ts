/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/services/administration/utilisateur.service.ts

Description :
    Services API des utilisateurs.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { api } from "../api";

import {
    Utilisateur,
    UtilisateurCreate,
    UtilisateurResponse,
    UtilisateurUpdate,
} from "@/types/administration/utilisateur";

interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

const URL = "/administration/utilisateurs/";

export const UtilisateurService = {

    async getAll(params?: Record<string, unknown>) {
        const response = await api.get<
            PaginatedResponse<Utilisateur>
        >(
            URL,
            {
                params,
            },
        );

        return response.data;
    },

    async getById(id: number) {
        const response = await api.get<Utilisateur>(
            `${URL}${id}/`,
        );

        return response.data;
    },

    async create(
        data: UtilisateurCreate,
    ) {
        const response =
            await api.post<UtilisateurResponse>(
                URL,
                data,
            );

        return response.data;
    },

    async update(
        id: number,
        data: UtilisateurUpdate,
    ) {
        const response =
            await api.patch<Utilisateur>(
                `${URL}${id}/`,
                data,
            );

        return response.data;
    },

    async delete(
        id: number,
    ) {
        await api.delete(
            `${URL}${id}/`,
        );
    },

    async reinitialiserMotDePasse(
        id: number,
    ): Promise<{
        message: string;
        password: string;
    }> {

        const { data } = await api.post(
            `/administration/utilisateurs/${id}/reinitialiser-mot-de-passe/`,
        );

        return data;

    },

    async changerStatut(
        id: number,
    ): Promise<Utilisateur> {

        const { data } = await api.post(
            `/administration/utilisateurs/${id}/changer-statut/`,
        );

        return data;

    },

};