/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/services/administration/permission.service.ts

Description :
    Service des permissions.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { api }  from "../api";

import type {
    Permission,
} from "@/types/administration/permission";

interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export const PermissionService = {

    async getAll(
        params?: Record<string, unknown>,
    ): Promise<
        PaginatedResponse<Permission>
    > {

        const { data } =
            await api.get(
                "/administration/permissions/",
                {
                    params,
                },
            );

        return data;

    },

    async getById(
        id: number,
    ): Promise<Permission> {

        const { data } =
            await api.get(
                `/administration/permissions/${id}/`,
            );

        return data;

    },

};