/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/hooks/administration/usePermissions.ts

Description :
    Hooks React Query des permissions.

Auteur : SGCP
Version : 1.0
==========================================================
*/

"use client";

import { useQuery } from "@tanstack/react-query";

import { PermissionService } from "@/services/administration/permission.service";

const QUERY_KEY = ["permissions"];

export function usePermissions(
    params?: Record<string, unknown>,
) {

    return useQuery({

        queryKey: [
            ...QUERY_KEY,
            params,
        ],

        queryFn: () =>
            PermissionService.getAll(
                params,
            ),

    });

}

export function usePermission(
    id: number,
) {

    return useQuery({

        queryKey: [
            ...QUERY_KEY,
            id,
        ],

        queryFn: () =>
            PermissionService.getById(
                id,
            ),

        enabled: !!id,

    });

}