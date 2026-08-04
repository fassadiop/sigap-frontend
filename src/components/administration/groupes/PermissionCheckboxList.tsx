"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/components/administration/groupes/PermissionCheckboxList.tsx

Description :
    Liste des permissions regroupées
    par application et modèle.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { useMemo, useState } from "react";

import { Checkbox } from "@/components/ui";

import { usePermissions } from "@/hooks/administration/usePermissions";

import type {
    Permission,
} from "@/types/administration/permission";

import {
    Search,
    ChevronDown,
    ChevronRight,
} from "lucide-react";

import {
    Input,
} from "@/components/ui";

interface PermissionCheckboxListProps {

    value: number[];

    onChange: (
        value: number[],
    ) => void;

}

export default function PermissionCheckboxList({

    value,

    onChange,

}: PermissionCheckboxListProps) {

    const {

        data,

        isLoading,

        isError,

    } = usePermissions({
        page_size: 500,
    });

    const [search, setSearch] =
        useState("");

    const [applicationsOuvertes, setApplicationsOuvertes] =
        useState<Record<string, boolean>>({});

    const [modelesOuverts, setModelesOuverts] =
        useState<Record<string, boolean>>({});

    const permissionsParApplication =
    useMemo(() => {

        if (!data) {

            return {};

        }

        return data.results.reduce(
            (
                resultat,
                permission,
            ) => {

                const texte =
                    search.toLowerCase();

                if (
                    texte &&
                    !permission.application
                        .toLowerCase()
                        .includes(texte) &&
                    !permission.modele
                        .toLowerCase()
                        .includes(texte) &&
                    !permission.name
                        .toLowerCase()
                        .includes(texte) &&
                    !permission.action
                        .toLowerCase()
                        .includes(texte)
                ) {

                    return resultat;

                }

                if (
                    !resultat[
                        permission.application
                    ]
                ) {

                    resultat[
                        permission.application
                    ] = {};

                }

                if (
                    !resultat[
                        permission.application
                    ][
                        permission.modele
                    ]
                ) {

                    resultat[
                        permission.application
                    ][
                        permission.modele
                    ] = [];

                }

                resultat[
                    permission.application
                ][
                    permission.modele
                ].push(permission);

                return resultat;

            },
            {} as Record<
                string,
                Record<
                    string,
                    Permission[]
                >
            >,
        );

    }, [data, search]);

        if (isLoading) {

        return (
            <p className="text-sm text-muted-foreground">
                Chargement des permissions...
            </p>
        );

    }

    if (isError || !data) {

        return (
            <p className="text-sm text-destructive">
                Impossible de charger les permissions.
            </p>
        );

    }

    const toggleModele = (
        permissions: Permission[],
        checked: boolean,
    ) => {

        const ids =
            permissions.map(
                (permission) =>
                    permission.id,
            );

        if (checked) {

            onChange([
                ...new Set([
                    ...value,
                    ...ids,
                ]),
            ]);

        } else {

            onChange(
                value.filter(
                    (id) =>
                        !ids.includes(id),
                ),
            );

        }

    };

    const modeleComplet = (
        permissions: Permission[],
    ) =>

        permissions.every(
            (permission) =>
                value.includes(
                    permission.id,
                ),
        );

    return (

        <div className="space-y-6">

            <div className="relative">

                <Search
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                />

                <Input
                    value={search}
                    onChange={(event) =>
                        setSearch(
                            event.target.value,
                        )
                    }
                    placeholder="Rechercher une permission..."
                    className="pl-10"
                />

            </div>

            {Object.entries(
                permissionsParApplication,
            ).map(
                ([
                    application,
                    modeles,
                ]) => (

                    <div
                        key={application}
                        className="rounded-lg border"
                    >

                        <button
                            type="button"
                            onClick={() =>
                                setApplicationsOuvertes((previous) => ({
                                    ...previous,
                                    [application]:
                                        !previous[application],
                                }))
                            }
                            className="flex w-full items-center justify-between border-b bg-muted px-4 py-3"
                        >

                            <div className="flex items-center gap-2">

                                {applicationsOuvertes[application] ? (

                                    <ChevronDown className="h-4 w-4" />

                                ) : (

                                    <ChevronRight className="h-4 w-4" />

                                )}

                                <span className="font-semibold uppercase">

                                    {application}

                                </span>

                                <span className="rounded bg-primary/10 px-2 py-0.5 text-xs">

                                    {Object.values(modeles)
                                        .flat()
                                        .length}

                                </span>

                            </div>

                        </button>

                        {applicationsOuvertes[application] && (
                            <div className="space-y-4 p-4">
                                {Object.entries(
                                    modeles,
                                ).map(
                                    ([
                                        modele,
                                        permissions,
                                    ]) => (

                                        <div
                                            key={modele}
                                            className="space-y-3"
                                        >

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setModelesOuverts((previous) => ({
                                                        ...previous,
                                                        [`${application}.${modele}`]:
                                                            !previous[
                                                                `${application}.${modele}`
                                                            ],
                                                    }))
                                                }
                                                className="flex w-full items-center justify-between rounded-md bg-muted/40 px-3 py-2"
                                            >

                                                <div className="flex items-center gap-2">

                                                    {modelesOuverts[
                                                        `${application}.${modele}`
                                                    ] ? (

                                                        <ChevronDown className="h-4 w-4" />

                                                    ) : (

                                                        <ChevronRight className="h-4 w-4" />

                                                    )}

                                                    <span className="font-medium capitalize">

                                                        {modele}

                                                    </span>

                                                    <span className="rounded bg-primary/10 px-2 py-0.5 text-xs">

                                                        {permissions.length}

                                                    </span>

                                                </div>

                                            </button>

                                            {modelesOuverts[
                                                `${application}.${modele}`
                                            ] && (

                                                <div className="space-y-4">

                                                    <label className="flex items-center gap-2 rounded-md bg-primary/5 p-2">

                                                        <Checkbox
                                                            checked={modeleComplet(
                                                                permissions,
                                                            )}
                                                            onChange={(event) =>
                                                                toggleModele(
                                                                    permissions,
                                                                    event.target.checked,
                                                                )
                                                            }
                                                        />

                                                        <span className="font-medium">
                                                            Tout sélectionner
                                                        </span>

                                                    </label>

                                                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

                                                        {permissions.map(
                                                            (
                                                                permission,
                                                            ) => (

                                                                <label
                                                                    key={
                                                                        permission.id
                                                                    }
                                                                    className="flex items-center gap-2 rounded-md border p-2 hover:bg-muted/50"
                                                                >

                                                                    <Checkbox
                                                                        checked={value.includes(permission.id)}
                                                                        onChange={(event) => {

                                                                            const checked =
                                                                                event.target.checked;

                                                                            if (checked) {

                                                                                onChange([
                                                                                    ...value,
                                                                                    permission.id,
                                                                                ]);

                                                                            } else {

                                                                                onChange(
                                                                                    value.filter(
                                                                                        (id) =>
                                                                                            id !==
                                                                                            permission.id,
                                                                                    ),
                                                                                );

                                                                            }

                                                                        }}
                                                                    />

                                                                    <span className="text-sm">

                                                                        {
                                                                            {
                                                                                add: "Ajouter",
                                                                                change: "Modifier",
                                                                                delete: "Supprimer",
                                                                                view: "Consulter",
                                                                            }[permission.action] ??
                                                                            permission.action
                                                                        }

                                                                    </span>

                                                                </label>

                                                            ),
                                                        )}

                                                    </div>

                                                </div>

                                            )}

                                        </div>

                                    ),
                                )}
                            </div>

                        )}

                    </div>

                ),
            )}

        </div>

    );

}