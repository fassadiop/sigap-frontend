// src/features/evenements/pages/EvenementListePage.tsx

"use client";

import Link from "next/link";
import { useState } from "react";

import Pagination from "@/components/ui/Pagination";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useDeleteEvenement } from "../hooks/useDeleteEvenement";
import { useEvenements } from "../hooks/useEvenements";

export default function EvenementListPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const { data, isLoading, isError } = useEvenements(
    page,
    search
  );

  const deleteMutation = useDeleteEvenement();

  if (isLoading) {
    return <div>Chargement des événements...</div>;
  }

  if (isError) {
    return (
      <div className="text-destructive">
        Impossible de charger les événements.
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-muted-foreground">
        Aucun événement trouvé.
      </div>
    );
  }

  const evenements = data.results;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Événements de carrière</CardTitle>

        <Button
            nativeButton={false}
            render={<Link href="/evenements/nouveau" />}
        >
            Nouvel événement
        </Button>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Agent</TableHead>
              <TableHead>Événement</TableHead>
              <TableHead>Date d'effet</TableHead>
              <TableHead className="text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {evenements.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center text-muted-foreground"
                >
                  Aucun événement trouvé.
                </TableCell>
              </TableRow>
            ) : (
              evenements.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    {item.agent.prenom} {item.agent.nom}
                  </TableCell>

                  <TableCell>
                    {item.type_evenement.libelle}
                  </TableCell>

                  <TableCell>
                    {item.date_effet}
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                          nativeButton={false}
                          variant="outline"
                          size="sm"
                          render={
                              <Link href={`/rh/evenements/${item.id}`} />
                          }
                      >
                          Consulter
                      </Button>

                      <Button
                          nativeButton={false}
                          size="sm"
                          render={
                              <Link href={`/evenements/${item.id}/modifier`} />
                          }
                      >
                          Modifier
                      </Button>

                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() =>
                          deleteMutation.mutate(item.id)
                        }
                        disabled={deleteMutation.isPending}
                      >
                        Supprimer
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <Pagination
          page={page}
          total={data.count}
          pageSize={10}
          onPageChange={setPage}
        />
      </CardContent>
    </Card>
  );
}