// src/features/evenements/components/EvenementToolbar.tsx

"use client";

import { Plus, Search, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface Props {
  search: string;

  onSearchChange: (
    value: string
  ) => void;

  onAdd: () => void;

  onFilters?: () => void;
}

export default function EvenementToolbar({
  search,
  onSearchChange,
  onAdd,
  onFilters,
}: Props) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

      <div className="relative flex-1 max-w-lg">

        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={search}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          placeholder="Rechercher un agent, un matricule, un événement..."
          className="pl-10"
        />

      </div>

      <div className="flex items-center gap-2">

        <Button
          type="button"
          variant="outline"
          onClick={onFilters}
        >
          <SlidersHorizontal className="mr-2 h-4 w-4" />
          Filtres
        </Button>

        <Button
          type="button"
          onClick={onAdd}
        >
          <Plus className="mr-2 h-4 w-4" />
          Nouvel événement
        </Button>

      </div>

    </div>
  );
}