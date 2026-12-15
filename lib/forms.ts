import { FORMS_MODE } from "./site";

export type SubmitKind = "quote" | "partner" | "contact" | "review";
export type SubmitResult = { ok: true; reference: string; preview: boolean } | { ok: false; message: string };

/**
 * Couche d'envoi des formulaires — PHASE 1 (frontend).
 * Aucun backend n'est branché : en mode "preview", l'envoi est simulé localement et
 * aucune donnée ne quitte le navigateur. La phase 2 remplacera cette fonction par
 * l'appel aux Route Handlers (Supabase + Resend) après validation du frontend.
 */
export async function submitForm(kind: SubmitKind, _payload: unknown): Promise<SubmitResult> {
  void _payload;
  if (FORMS_MODE === "live") {
    return { ok: false, message: "L'envoi en ligne n'est pas encore activé. Appelez-nous au 06 19 36 80 22." };
  }
  await new Promise((r) => setTimeout(r, 900));
  const prefix = { quote: "DEV", partner: "PRO", contact: "MSG", review: "AVI" }[kind];
  return { ok: true, reference: `${prefix}-APERCU`, preview: true };
}
