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
} from "@/components/ui/dialog";

import { useValiderEvenement } from "../hooks/useValiderEvenement";

interface EvenementSuccessDialogProps {
  open: boolean;
  evenementId: number;
  onOpenChange: (open: boolean) => void;
}

export default function EvenementSuccessDialog({
  open,
  evenementId,
  onOpenChange,
}: EvenementSuccessDialogProps) {
  const router = useRouter();

  const mutation = useValiderEvenement();

  async function handleValider() {
    await mutation.mutateAsync(evenementId);

    onOpenChange(false);

    router.refresh();
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Événement enregistré avec succès
          </DialogTitle>

          <DialogDescription>
            L'événement a été enregistré avec succès.
            <br />
            Vous pouvez le valider immédiatement afin d'exécuter le moteur de
            carrière et appliquer les traitements métier correspondants, ou
            effectuer cette validation ultérieurement.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose
            render={
              <Button
                variant="outline"
                disabled={mutation.isPending}
              >
                Plus tard
              </Button>
            }
          />

          <Button
            onClick={handleValider}
            disabled={mutation.isPending}
          >
            {mutation.isPending
              ? "Validation..."
              : "Valider maintenant"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}