/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/services/administration/groupe.service.ts

Description :
    Service des groupes.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { api } from "../api";

import type {
    Groupe,
    GroupeCreate,
    GroupeDetail,
    GroupeUpdate,
} from "@/types/administration/groupe";

interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export const GroupeService = {

    async getAll(
        params?: Record<string, unknown>,
    ): Promise<
        PaginatedResponse<Groupe>
    > {

        const { data } =
            await api.get(
                "/administration/groupes/",
                {
                    params,
                },
            );

        return data;

    },

    async getById(
        id: number,
    ): Promise<GroupeDetail> {

        const { data } =
            await api.get(
                `/administration/groupes/${id}/`,
            );

        return data;

    },

    async create(
        payload: GroupeCreate,
    ): Promise<GroupeDetail> {

        const { data } =
            await api.post(
                "/administration/groupes/",
                payload,
            );

        return data;

    },

    async update(
        id: number,
        payload: GroupeUpdate,
    ): Promise<GroupeDetail> {

        const { data } =
            await api.put(
                `/administration/groupes/${id}/`,
                payload,
            );

        return data;

    },

    async delete(
        id: number,
    ): Promise<void> {

        await api.delete(
            `/administration/groupes/${id}/`,
        );

    },

};