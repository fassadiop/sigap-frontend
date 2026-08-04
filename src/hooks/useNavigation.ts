/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/hooks/useNavigation.ts

Description :
    Hook de navigation.
    Filtre automatiquement les menus
    selon les permissions de
    l'utilisateur connecté.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import {
    navigation,
    NavigationItem,
    NavigationChild,
} from "@/config/navigation";

import { useAuth } from "./useAuth";

export function useNavigation(): NavigationItem[] {

    const {
        hasPermission,
    } = useAuth();

    return navigation
        .map((menu) => {

            /*
            --------------------------------------
            Menu simple
            --------------------------------------
            */

            if (!menu.children) {

                if (
                    menu.permissions &&
                    !menu.permissions.every(
                        hasPermission,
                    )
                ) {

                    return null;

                }

                return menu;

            }

            /*
            --------------------------------------
            Sous-menus
            --------------------------------------
            */

            const children: NavigationChild[] =
                menu.children.filter(
                    (child) => {

                        if (
                            !child.permissions
                        ) {

                            return true;

                        }

                        return child.permissions.every(
                            hasPermission,
                        );

                    },
                );

            /*
            --------------------------------------
            Aucun sous-menu visible
            --------------------------------------
            */

            if (
                children.length === 0
            ) {

                return null;

            }

            return {

                ...menu,

                children,

            };

        })
        .filter(
            (
                menu,
            ): menu is NavigationItem =>
                menu !== null,
        );

}