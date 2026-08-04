"use client";

import { Plus, Search, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface DocumentToolbarProps {
  search: string;

  onSearchChange: (value: string) => void;

  onAdd: () => void;

  onFilters: () => void;
}

export default function DocumentToolbar({
  search,
  onSearchChange,
  onAdd,
  onFilters,
}: DocumentToolbarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-card p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">

      {/* Recherche */}
      <div className="relative w-full lg:max-w-md">

        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={search}
          onChange={(e) =>
            onSearchChange(e.target.value)
          }
          placeholder="Rechercher un document..."
          className="pl-10"
        />

      </div>

      {/* Actions */}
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
          Ajouter un document
        </Button>

      </div>

    </div>
  );
}