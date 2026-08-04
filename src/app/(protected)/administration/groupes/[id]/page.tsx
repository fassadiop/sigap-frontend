"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/app/(dashboard)/administration/groupes/[id]/page.tsx

Description :
    Consultation d'un groupe.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import Link from "next/link";
import { useParams } from "next/navigation";

import {
    ArrowLeft,
    Pencil,
    Shield,
    Users,
} from "lucide-react";

import {
    Button,
    Card,
} from "@/components/ui";

import { useGroupe } from "@/hooks/administration/useGroupes";

export default function GroupeDetailPage() {

    const params = useParams();

    const id = Number(
        params.id,
    );

    const {
        data: groupe,
        isLoading,
        isError,
    } = useGroupe(id);

        if (isLoading) {

        return (
            <p className="text-sm text-muted-foreground">
                Chargement...
            </p>
        );

    }

    if (isError || !groupe) {

        return (
            <p className="text-sm text-destructive">
                Impossible de charger le groupe.
            </p>
        );

    }

    return (

        <div className="mx-auto max-w-6xl space-y-6">

            <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                    <Link href="/administration/groupes">

                        <Button
                            variant="outline"
                            size="icon"
                        >

                            <ArrowLeft className="h-4 w-4" />

                        </Button>

                    </Link>

                    <div>

                        <h1 className="text-2xl font-semibold">
                            {groupe.name}
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Consultation du groupe.
                        </p>

                    </div>

                </div>

                <Link
                    href={`/administration/groupes/${groupe.id}/modifier`}
                >
                    <Button>

                        <Pencil className="mr-2 h-4 w-4" />

                        Modifier

                    </Button>
                </Link>

            </div>

            <Card className="p-6 space-y-6">

                <div className="flex items-center gap-3">

                    <Shield className="h-6 w-6" />

                    <div>

                        <h2 className="font-semibold">
                            Informations générales
                        </h2>

                        <p className="text-sm text-muted-foreground">
                            Informations du groupe.
                        </p>

                    </div>

                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    <div>

                        <p className="text-sm text-muted-foreground">
                            Nom
                        </p>

                        <p className="font-medium">
                            {groupe.name}
                        </p>

                    </div>

                    <div>

                        <p className="text-sm text-muted-foreground">
                            Utilisateurs
                        </p>

                        <div className="flex items-center gap-2">

                            <Users className="h-4 w-4" />

                            <span>
                                {groupe.nombre_utilisateurs}
                            </span>

                        </div>

                    </div>

                </div>

                <div>

                    <p className="mb-3 text-sm text-muted-foreground">
                        Permissions
                    </p>

                    <div className="flex flex-wrap gap-2">

                        {groupe.permissions.map(
                            (permission) => (
                                    
                                <span
                                    key={permission.id}
                                    className="rounded-md bg-muted px-3 py-1 text-sm"
                                >
                                    {permission.name}
                                </span>

                            ),
                        )}

                    </div>

                </div>

            </Card>

        </div>

    );
}