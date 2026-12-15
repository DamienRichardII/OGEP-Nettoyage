"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, proSchema, reviewSchema, type ContactValues, type ProValues, type ReviewValues } from "@/lib/schemas";
import { submitForm, type SubmitKind } from "@/lib/forms";
import { FORMS_MODE, site } from "@/lib/site";
import { services } from "@/lib/services";
import { ConsentField, Field, FormNotice, Honeypot } from "./fields";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

function Done({ title, text, reference, preview }: { title: string; text: string; reference: string; preview: boolean }) {
  return (
    <div role="status" className="card p-8 text-center">
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-turq/15 text-turq-700"><Icon name="checkcircle" size={34} /></span>
      <h3 className="mt-5 text-2xl font-bold">{title}</h3>
      <p className="mx-auto mt-3 max-w-md text-muted">{text}</p>
      <p className="mt-4 text-sm text-muted">Référence : <strong className="text-navy">{reference}</strong></p>
      {preview && <p className="mx-auto mt-4 max-w-md rounded-xl border border-turq/40 bg-turq/10 px-4 py-3 text-sm text-navy">Mode aperçu : aucune donnée n&apos;a été transmise.</p>}
    </div>
  );
}

function useSubmit(kind: SubmitKind) {
  const [state, set] = useState<{ status: "idle" | "sending" | "done" | "error"; reference?: string; preview?: boolean; message?: string }>({ status: "idle" });
  const run = async (data: unknown) => {
    set({ status: "sending" });
    const r = await submitForm(kind, data);
    set(r.ok ? { status: "done", reference: r.reference, preview: r.preview } : { status: "error", message: r.message });
  };
  return [state, run] as const;
}

const Submit = ({ sending, children }: { sending: boolean; children: React.ReactNode }) => (
  <button type="submit" disabled={sending} className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">{sending ? "Envoi en cours…" : children}{!sending && <Icon name="arrow" size={18} className="arrow" />}</button>
);
const ErrBox = ({ m }: { m?: string }) => (m ? <p role="alert" className="err rounded-xl border border-red-200 bg-red-50 px-4 py-3">{m}</p> : null);

export function ProForm() {
  const { register, control, trigger, handleSubmit, formState: { errors } } = useForm<ProValues>({ resolver: zodResolver(proSchema), mode: "onTouched", defaultValues: { consent: false as unknown as true } });
  const [st, run] = useSubmit("partner");
  if (st.status === "done") return <Done title="Merci pour votre message" text="Nous revenons vers vous rapidement pour échanger sur votre besoin et un éventuel partenariat." reference={st.reference!} preview={!!st.preview} />;
  return (
    <form onSubmit={handleSubmit(run)} noValidate className="card relative grid gap-5 p-6 sm:p-8" aria-label="Formulaire partenaire professionnel">
      <Honeypot {...register("website")} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom de la structure" required error={errors.organisation?.message}>{(p) => <input {...p} {...register("organisation")} className="input" autoComplete="organization" />}</Field>
        <Field label="Nom du référent" required error={errors.referent?.message}>{(p) => <input {...p} {...register("referent")} className="input" autoComplete="name" />}</Field>
        <Field label="Fonction" required error={errors.role?.message}>{(p) => <input {...p} {...register("role")} className="input" autoComplete="organization-title" />}</Field>
        <Field label="Téléphone" required error={errors.phone?.message}>{(p) => <input {...p} {...register("phone")} className="input" type="tel" inputMode="tel" autoComplete="tel" />}</Field>
        <Field label="Email professionnel" required error={errors.email?.message}>{(p) => <input {...p} {...register("email")} className="input" type="email" autoComplete="email" />}</Field>
        <Field label="Secteur géographique" required error={errors.sector?.message}>{(p) => <input {...p} {...register("sector")} className="input" placeholder="Ex. : Gien, Montargis, Orléans…" />}</Field>
      </div>
      <Field label="Nature du besoin" required error={errors.need?.message}>{(p) => <input {...p} {...register("need")} className="input" placeholder="Ex. : remise en état avant relogement, entretien régulier…" />}</Field>
      <Field label="Intervention" required error={errors.recurrence?.message}>
        {(p) => (<select {...p} {...register("recurrence")} defaultValue="" className="input"><option value="" disabled>Choisir…</option><option>Intervention ponctuelle</option><option>Intervention récurrente</option><option>À définir</option></select>)}
      </Field>
      <Field label="Message" error={errors.message?.message} hint="Merci de ne pas transmettre de données médicales ni d'informations sur les personnes protégées.">{(p) => <textarea {...p} {...register("message")} rows={4} className="input" />}</Field>
      <ConsentField control={control} name="consent" onAfterChange={() => void trigger("consent")} error={errors.consent?.message}>J&apos;accepte que ces informations soient utilisées pour répondre à ma demande, conformément à la <a href="/politique-confidentialite" className="font-semibold text-deep underline">politique de confidentialité</a>.</ConsentField>
      <FormNotice preview={FORMS_MODE === "preview"} />
      <ErrBox m={st.message} />
      <Submit sending={st.status === "sending"}>Échanger sur un partenariat</Submit>
    </form>
  );
}

export function ContactForm() {
  const { register, control, trigger, handleSubmit, formState: { errors } } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), mode: "onTouched", defaultValues: { consent: false as unknown as true } });
  const [st, run] = useSubmit("contact");
  if (st.status === "done") return <Done title="Message envoyé" text="Merci. Nous vous répondrons dans les meilleurs délais." reference={st.reference!} preview={!!st.preview} />;
  return (
    <form onSubmit={handleSubmit(run)} noValidate className="card relative grid gap-5 p-6 sm:p-8" aria-label="Formulaire de contact">
      <Honeypot {...register("website")} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom" required error={errors.name?.message}>{(p) => <input {...p} {...register("name")} className="input" autoComplete="name" />}</Field>
        <Field label="Téléphone" error={errors.phone?.message}>{(p) => <input {...p} {...register("phone")} className="input" type="tel" inputMode="tel" autoComplete="tel" />}</Field>
      </div>
      <Field label="Email" required error={errors.email?.message}>{(p) => <input {...p} {...register("email")} className="input" type="email" autoComplete="email" />}</Field>
      <Field label="Objet" required error={errors.subject?.message}>{(p) => <input {...p} {...register("subject")} className="input" />}</Field>
      <Field label="Message" required error={errors.message?.message}>{(p) => <textarea {...p} {...register("message")} rows={5} className="input" />}</Field>
      <ConsentField control={control} name="consent" onAfterChange={() => void trigger("consent")} error={errors.consent?.message}>J&apos;accepte que ces informations soient utilisées pour répondre à ma demande, conformément à la <a href="/politique-confidentialite" className="font-semibold text-deep underline">politique de confidentialité</a>.</ConsentField>
      <FormNotice preview={FORMS_MODE === "preview"} />
      <ErrBox m={st.message} />
      <Submit sending={st.status === "sending"}>Envoyer le message</Submit>
      <p className="text-sm text-muted">Pour un devis, utilisez plutôt <a href="/devis" className="font-semibold text-deep underline">le formulaire de devis</a> ou appelez le {site.phone}.</p>
    </form>
  );
}

export function ReviewForm() {
  const { register, control, trigger, handleSubmit, setValue, watch, formState: { errors } } = useForm<ReviewValues>({ resolver: zodResolver(reviewSchema), mode: "onTouched", defaultValues: { rating: 0 as unknown as number, publishConsent: false as unknown as true } });
  const [st, run] = useSubmit("review");
  const rating = watch("rating") as number;
  if (st.status === "done") return <Done title="Merci pour votre avis" text="Il sera examiné avant publication, uniquement sur des critères d'authenticité, de confidentialité et de respect." reference={st.reference!} preview={!!st.preview} />;
  return (
    <form onSubmit={handleSubmit(run)} noValidate className="card relative grid gap-5 p-6 sm:p-8" aria-label="Formulaire d'avis client">
      <Honeypot {...register("website")} />
      <Field label="Prénom ou pseudonyme" required error={errors.name?.message}>{(p) => <input {...p} {...register("name")} className="input" autoComplete="given-name" />}</Field>
      <fieldset className="field">
        <legend className="label">Votre note <span aria-hidden="true" className="text-turq-700">*</span></legend>
        <div role="radiogroup" aria-label="Note de 1 à 5" className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} sur 5`} onClick={() => setValue("rating", n, { shouldValidate: true })} className="grid size-11 cursor-pointer place-items-center rounded-lg hover:bg-glacier">
              <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" className={cn("transition-colors", rating >= n ? "fill-amber-400 stroke-amber-500" : "fill-transparent stroke-slate-300")} strokeWidth="1.6" strokeLinejoin="round"><path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.2l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z" /></svg>
            </button>
          ))}
        </div>
        {errors.rating && <p role="alert" className="err">{errors.rating.message}</p>}
      </fieldset>
      <Field label="Prestation concernée" required error={errors.service?.message}>
        {(p) => (<select {...p} {...register("service")} defaultValue="" className="input"><option value="" disabled>Choisir…</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}<option>Autre</option></select>)}
      </Field>
      <Field label="Votre commentaire" required error={errors.comment?.message} hint="Merci de ne pas mentionner de noms de tiers ni d'informations personnelles.">{(p) => <textarea {...p} {...register("comment")} rows={5} className="input" />}</Field>
      <ConsentField control={control} name="publishConsent" onAfterChange={() => void trigger("publishConsent")} error={errors.publishConsent?.message}>J&apos;autorise OGEP NETTOYAGE à publier mon avis (prénom ou pseudonyme, note, date et commentaire) sur ce site.</ConsentField>
      <FormNotice preview={FORMS_MODE === "preview"} />
      <ErrBox m={st.message} />
      <Submit sending={st.status === "sending"}>Publier mon avis</Submit>
    </form>
  );
}
