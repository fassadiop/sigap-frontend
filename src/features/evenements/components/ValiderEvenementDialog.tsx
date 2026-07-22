"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useValiderEvenement } from "../hooks/useValiderEvenement";

interface ValiderEvenementDialogProps {
  evenementId: number;
}

export default function ValiderEvenementDialog({
  evenementId,
}: ValiderEvenementDialogProps) {
  const router = useRouter();

  const mutation = useValiderEvenement();

  async function handleValider() {
    await mutation.mutateAsync(evenementId);

    router.refresh();
  }

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button disabled={mutation.isPending}>
            Valider
          </Button>
        }
      />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Validation de l'événement
          </DialogTitle>

          <DialogDescription>
            Vous êtes sur le point de valider cet événement.
            <br />
            Cette opération validera définitivement cet événement et exécutera le moteur de carrière
            afin de créer les données métier correspondantes.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
            <DialogClose
                render={
                    <Button variant="outline">
                        Annuler
                    </Button>
                }
            />

            <Button
                onClick={handleValider}
                disabled={mutation.isPending}
            >
                {mutation.isPending
                    ? "Validation..."
                    : "Confirmer"}
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}