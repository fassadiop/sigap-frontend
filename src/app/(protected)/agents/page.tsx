"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, UserRound } from "lucide-react";
import Pagination from "@/components/ui/Pagination";
import { Input } from "@/components/ui";
import { useAgents } from "@/features/agents/hooks/useAgents";

export default function AgentsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useAgents(search, page);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Agents
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Consultation et gestion des agents
          </p>
        </div>

        <Link
          href="/agents/nouveau"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Nouvel agent
        </Link>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Rechercher un agent..."
          className="pl-10"
        />
      </div>

      {isLoading && (
        <p className="text-sm text-muted-foreground">
          Chargement des agents...
        </p>
      )}

      {isError && (
        <p className="text-sm text-destructive">
          Impossible de charger la liste des agents.
        </p>
      )}

      {data && (
        <div className="overflow-hidden rounded-xl border bg-card">
          <div className="border-b px-6 py-4">
            <p className="text-sm text-muted-foreground">
              {data.count} agent{data.count > 1 ? "s" : ""} enregistré
              {data.count > 1 ? "s" : ""}
            </p>
          </div>

          <div className="divide-y">
            {data.results.map((agent) => {
              const identifiant =
                agent.numero_solde ||
                agent.matricule ||
                "Sans matricule";

              return (
                <Link
                  key={agent.id}
                  href={`/agents/${agent.id}`}
                  className="flex items-center justify-between gap-6 px-6 py-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                      <UserRound className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <p className="font-medium">
                        {agent.prenom} {agent.nom}
                      </p>

                      <p className="text-sm text-muted-foreground">
                        {identifiant}
                      </p>
                    </div>
                  </div>

                  <div className="hidden text-right md:block">
                    <p className="text-sm">
                      {agent.email || "Email non renseigné"}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Recruté(e) le {agent.date_recrutement}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
          <Pagination
            page={page}
            total={data.count}
            pageSize={10}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}