import { z } from "zod";

import { RecrutementSchema } from "./recrutement.schema";
import { TitularisationSchema } from "./titularisation.schema";
import { ReclassementSchema } from "./reclassement.schema";
import { NominationSchema } from "./nomination.schema";
import { AffectationSchema } from "./affectation.schema";
import { MutationSchema } from "./mutation.schema";
import { InterimSchema } from "./interim.schema";
import { FinInterimSchema } from "./fin-interim.schema";
import { MiseDispositionSchema } from "./mise-disposition.schema";
import { DetachementSchema } from "./detachement.schema";
import { DisponibiliteSchema } from "./disponibilite.schema";
import { ReintegrationSchema } from "./reintegration.schema";
import { FormationSchema } from "./formation.schema";
import { MissionSchema } from "./mission.schema";
import { CongeSchema } from "./conge.schema";
import { AbsenceSchema } from "./absence.schema";
import { SanctionSchema } from "./sanction.schema";
import { DecorationSchema } from "./decoration.schema";
import { DemissionSchema } from "./demission.schema";
import { RetraiteSchema } from "./retraite.schema";
import { RadiationSchema } from "./radiation.schema";
import { DecisionCongeSchema } from "./decision-conge.schema";

export const evenementSchema = z.object({
  // ============================
  // Champs communs
  // ============================

  agent: z
  .number()
  .gt(0, "L'agent est obligatoire."),

  type_evenement: z
    .number()
    .gt(0, "Le type d'événement est obligatoire."),

  statut: z
    .number()
    .gt(0, "Le statut est obligatoire."),

  position_administrative: z
  .number()
  .nullable()
  .optional(),

  date_effet: z
  .string()
  .min(1, "La date d'effet est obligatoire."),

  date_fin: z
  .string()
  .optional()
  .nullable(),

  reference_acte: z.string().optional(),

  objet: z.string().optional(),

  description: z.string().optional(),

  observation: z.string().optional(),

  // ============================
  // Données spécifiques
  // ============================

  recrutement: RecrutementSchema.optional(),

  titularisation: TitularisationSchema.optional(),

  reclassement: ReclassementSchema.optional(),

  nomination: NominationSchema.optional(),

  affectation: AffectationSchema.optional(),

  mutation: MutationSchema.optional(),

  interim: InterimSchema.optional(),

  fin_interim: FinInterimSchema.optional(),

  mise_disposition: MiseDispositionSchema.optional(),

  detachement: DetachementSchema.optional(),

  disponibilite: DisponibiliteSchema.optional(),

  reintegration: ReintegrationSchema.optional(),

  formation: FormationSchema.optional(),

  mission: MissionSchema.optional(),

  decision_conge: DecisionCongeSchema.optional(),

  conge: CongeSchema.optional(),

  absence: AbsenceSchema.optional(),

  sanction: SanctionSchema.optional(),

  decoration: DecorationSchema.optional(),

  demission: DemissionSchema.optional(),

  retraite: RetraiteSchema.optional(),

  radiation: RadiationSchema.optional(),
});

export type EvenementFormData = z.infer<
  typeof evenementSchema
>;