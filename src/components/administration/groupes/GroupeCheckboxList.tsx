"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/components/administration/groupes/GroupeCheckboxList.tsx

Description :
    Liste de sélection des groupes
    d'un utilisateur.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { Checkbox } from "@/components/ui";

import { useGroupes } from "@/hooks/administration/useGroupes";

interface GroupeCheckboxListProps {
    value: number[];
    onChange: (value: number[]) => void;
    disabled?: boolean;
}

export default function GroupeCheckboxList({
    value,
    onChange,
    disabled = false,
}: GroupeCheckboxListProps) {

    const {
        data,
        isLoading,
    } = useGroupes();

    const toggleGroupe = (
        groupeId: number,
    ) => {

        if (value.includes(groupeId)) {

            onChange(
                value.filter(
                    (id) => id !== groupeId,
                ),
            );

            return;

        }

        onChange([
            ...value,
            groupeId,
        ]);

    };

    if (isLoading) {

        return (
            <p className="text-sm text-muted-foreground">
                Chargement des groupes...
            </p>
        );

    }

    return (

        <div className="space-y-3">

            {data?.results.map((groupe) => (

                <label
                    key={groupe.id}
                    className="flex items-center gap-3 rounded-md border p-3 hover:bg-muted/50 cursor-pointer"
                >

                    <Checkbox
                        checked={value.includes(
                            groupe.id,
                        )}
                        disabled={disabled}
                        onChange={() =>
                            toggleGroupe(
                                groupe.id,
                            )
                        }
                    />

                    <span className="text-sm font-medium">
                        {groupe.name}
                    </span>

                </label>

            ))}

        </div>

    );

}