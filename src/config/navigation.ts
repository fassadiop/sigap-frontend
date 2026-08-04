/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/config/navigation.ts

Description :
    Configuration de la navigation principale.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import {
    Building2,
    CalendarCheck,
    FolderOpen,
    LayoutDashboard,
    Settings,
    Shield,
    Users,
} from "lucide-react";

import { ROUTES } from "./routes";

export interface NavigationChild {

    /**
     * Libellé.
     */
    title: string;

    /**
     * Route.
     */
    href: string;

    /**
     * Permissions nécessaires.
     * Si vide, le menu est visible.
     */
    permissions?: string[];

}

export interface NavigationItem {

    /**
     * Libellé.
     */
    title: string;

    /**
     * Route.
     */
    href?: string;

    /**
     * Icône.
     */
    icon: React.ElementType;

    /**
     * Permissions nécessaires.
     */
    permissions?: string[];

    /**
     * Sous-menus.
     */
    children?: NavigationChild[];

}

export const navigation: NavigationItem[] = [

    {
        title: "Dashboard",

        href: ROUTES.DASHBOARD,

        icon: LayoutDashboard,
    },

    {
        title: "Évènements",

        href: ROUTES.EVENEMENTS,

        icon: CalendarCheck,

        permissions: [
            "rh.view_evenementcarriere",
        ],
    },

    {
        title: "Agents",

        href: ROUTES.AGENTS,

        icon: Users,

        permissions: [
            "rh.view_agent",
        ],
    },

    {
        title: "Documents",

        href: ROUTES.DOCUMENTS,

        icon: FolderOpen,

        permissions: [
            "rh.view_documentagent",
        ],
    },

    {
        title: "Organisation",

        icon: Building2,

        children: [

            {
                title: "Structures",

                href: ROUTES.STRUCTURES,

                permissions: [
                    "organisation.view_structure",
                ],
            },

            {
                title: "Unités",

                href: ROUTES.UNITES,

                permissions: [
                    "organisation.view_uniteorganisationnelle",
                ],
            },

            {
                title: "Postes",

                href: ROUTES.POSTES,

                permissions: [
                    "organisation.view_poste",
                ],
            },

        ],
    },

    {
        title: "Administration",

        icon: Shield,

        children: [

            {
                title: "Utilisateurs",

                href: ROUTES.UTILISATEURS,

                permissions: [
                    "administration.view_utilisateur",
                ],
            },

            {
                title: "Groupes",

                href: ROUTES.GROUPES,

                permissions: [
                    "auth.view_group",
                ],
            },

        ],
    },

    {
        title: "Paramètres",

        href: ROUTES.PARAMETRES,

        icon: Settings,
    },

];