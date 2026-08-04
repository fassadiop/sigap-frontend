"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/app/(dashboard)/administration/groupes/page.tsx

Description :
    Liste des groupes d'administration.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import Link from "next/link";
import { useState } from "react";

import {
    Search,
    Shield,
} from "lucide-react";

import { Input } from "@/components/ui/Input";
import Pagination from "@/components/ui/Pagination";

import { useGroupes } from "@/hooks/administration/useGroupes";

export default function GroupesPage() {

    const [search, setSearch] =
        useState("");

    const [page, setPage] =
        useState(1);

    const {
        data,
        isLoading,
        isError,
    } = useGroupes({
        search,
        page,
    });

    return (

        <div className="space-y-6">

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-2xl font-bold">
                        Groupes
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Gestion des groupes
                        d'administration.
                    </p>

                </div>

                <Link
                    href="/administration/groupes/nouveau"
                    className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                    Nouveau groupe
                </Link>

            </div>

            <div className="relative max-w-md">

                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                    value={search}
                    onChange={(event) => {

                        setSearch(
                            event.target.value,
                        );

                        setPage(1);

                    }}
                    placeholder="Rechercher un groupe..."
                    className="pl-10"
                />

            </div>

            {isLoading && (

                <p className="text-sm text-muted-foreground">
                    Chargement...
                </p>

            )}

            {isError && (

                <p className="text-sm text-destructive">
                    Impossible de charger les groupes.
                </p>

            )}

            {data && (

                <div className="overflow-hidden rounded-xl border bg-card">

                    <div className="border-b px-6 py-4">

                        <p className="text-sm text-muted-foreground">

                            {data.count} groupe
                            {data.count > 1
                                ? "s"
                                : ""}

                        </p>

                    </div>

                    <div className="divide-y">

                        {data.results.map(
                            (
                                groupe,
                            ) => (

                                <Link
                                    key={groupe.id}
                                    href={`/administration/groupes/${groupe.id}`}
                                    className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-muted/50"
                                >

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">

                                            <Shield className="h-5 w-5" />

                                        </div>

                                        <div>

                                            <p className="font-medium">
                                                {groupe.name}
                                            </p>

                                            <p className="text-sm text-muted-foreground">

                                                {groupe.nombre_utilisateurs} utilisateur
                                                {groupe.nombre_utilisateurs > 1
                                                    ? "s"
                                                    : ""}

                                            </p>

                                        </div>

                                    </div>

                                </Link>

                            ),
                        )}

                    </div>

                    <Pagination
                        page={page}
                        total={data.count}
                        pageSize={30}
                        onPageChange={setPage}
                    />

                </div>

            )}

        </div>

    );

}