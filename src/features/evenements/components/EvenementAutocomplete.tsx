"use client";

import { useState } from "react";

import AsyncAutocomplete from "@/components/ui/AsyncAutocomplete";

import EvenementService, { EvenementRecherche } from "@/services/evenements.service";

interface Props {
  /**
   * Identifiant de l'événement sélectionné.
   */
  evenementId: number | null;

  /**
   * Événement déjà sélectionné (utile en modification).
   */
  selectedEvenement?: EvenementRecherche | null;

  /**
   * Déclenché lors de la sélection.
   */
  onChange: (
    evenement: EvenementRecherche | null
  ) => void;

  placeholder?: string;

  disabled?: boolean;
}

export default function EvenementAutocomplete({
  evenementId,
  selectedEvenement = null,
  onChange,
  placeholder = "Rechercher un événement...",
  disabled = false,
}: Props) {
  const [selected, setSelected] =
    useState<EvenementRecherche | null>(
      selectedEvenement
    );

  async function rechercher(
    query: string
  ): Promise<EvenementRecherche[]> {
    return EvenementService.search(query);
  }

  function handleChange(
    evenement: EvenementRecherche | null
  ) {
    setSelected(evenement);

    onChange(evenement);
  }

  return (
    <AsyncAutocomplete<EvenementRecherche>
      value={evenementId}
      selectedItem={selected}
      onChange={handleChange}
      search={rechercher}
      placeholder={placeholder}
      disabled={disabled}
      emptyMessage="Aucun événement trouvé"
      getDisplayValue={(item) =>
        `${item.agent.matricule} - ${item.agent.prenom} ${item.agent.nom}`
      }
      renderItem={(item) => (
        <div className="space-y-1">

          <div className="font-medium">
            {item.type_evenement.libelle}
          </div>

          <div className="text-sm text-muted-foreground">
            {item.agent.matricule}
            {" • "}
            {item.agent.prenom} {item.agent.nom}
          </div>

          <div className="text-xs text-muted-foreground">
            {item.date_effet}
          </div>

        </div>
      )}
    />
  );
}