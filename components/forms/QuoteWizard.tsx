"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clientTypes, quoteSchema, quoteServices, type QuoteValues } from "@/lib/schemas";
import { submitForm } from "@/lib/forms";
import { FORMS_MODE, site } from "@/lib/site";
import { ConsentField, Field, FormNotice, Honeypot } from "./fields";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const STEPS = ["Profil", "Prestation", "Intervention", "Photos", "Coordonnées", "Récapitulatif"] as const;
const FIELDS: FieldPath<QuoteValues>[][] = [
  ["clientType"], ["services"], ["housingType", "city", "postalCode", "description", "urgency", "dayPreference"], [], ["lastName", "firstName", "phone", "email", "consent"], [],
];
const MAX_FILES = 6, MAX_INPUT = 12 * 1024 * 1024;
type Photo = { id: string; name: string; url: string; blob: Blob };

/** Redimensionne et ré-encode en JPEG via canvas : réduit le poids et supprime les métadonnées EXIF (GPS compris). */
async function compress(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("compress"))), "image/jpeg", 0.8));
}

const clientIcons: Record<string, IconName> = { Particulier: "home", "Mandataire judiciaire": "file", Association: "users", "Service social": "handshake", "Structure médico-sociale": "building", "Autre professionnel": "users" };
const serviceIcons: Record<string, IconName> = { "Nettoyage complet": "home", Débarras: "truck", "Nettoyage Diogène": "heart", "Remise en état": "sparkles", "Nettoyage après sinistre": "droplets", "Entretien mensuel": "calendar", "Autre demande": "file" };

export function QuoteWizard() {
  const presetService = useSearchParams().get("prestation") ?? undefined;
  const reduce = useReducedMotion();
  const top = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoErr, setPhotoErr] = useState("");
  const [drag, setDrag] = useState(false);
  const [state, setState] = useState<{ s: "idle" | "sending" | "done" | "error"; ref?: string; preview?: boolean; msg?: string }>({ s: "idle" });
  const { register, control, handleSubmit, trigger, watch, setValue, getValues, formState: { errors } } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema), mode: "onTouched",
    defaultValues: { services: presetService && (quoteServices as readonly string[]).includes(presetService) ? [presetService as (typeof quoteServices)[number]] : [], dayPreference: "Indifférent", consent: false as unknown as true },
  });
  const v = watch();

  useEffect(() => () => photos.forEach((p) => URL.revokeObjectURL(p.url)), []); // eslint-disable-line react-hooks/exhaustive-deps

  const go = async (to: number) => {
    if (to > step) { const ok = await trigger(FIELDS[step]!); if (!ok) return; }
    setDir(to > step ? 1 : -1); setStep(to);
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
  };

  const addFiles = async (list: FileList | File[]) => {
    setPhotoErr("");
    const out: Photo[] = [];
    for (const f of Array.from(list)) {
      if (photos.length + out.length >= MAX_FILES) { setPhotoErr(`Maximum ${MAX_FILES} photographies.`); break; }
      if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { setPhotoErr("Formats acceptés : JPEG, PNG ou WebP."); continue; }
      if (f.size > MAX_INPUT) { setPhotoErr("Une photographie dépasse 12 Mo."); continue; }
      try { const blob = await compress(f); out.push({ id: crypto.randomUUID(), name: f.name.replace(/\.[^.]+$/, "") + ".jpg", url: URL.createObjectURL(blob), blob }); }
      catch { setPhotoErr("Impossible de lire l'une des images."); }
    }
    setPhotos((p) => [...p, ...out]);
  };
  const removePhoto = (id: string) => setPhotos((p) => { const x = p.find((q) => q.id === id); if (x) URL.revokeObjectURL(x.url); return p.filter((q) => q.id !== id); });

  const onSubmit = handleSubmit(async (data) => {
    setState({ s: "sending" });
    const r = await submitForm("quote", { ...data, photos: photos.length });
    setState(r.ok ? { s: "done", ref: r.reference, preview: r.preview } : { s: "error", msg: r.message });
    if (r.ok) top.current?.scrollIntoView({ block: "start" });
  });

  if (state.s === "done")
    return (
      <div ref={top} role="status" className="card mx-auto max-w-2xl p-8 text-center sm:p-12">
        <span className="mx-auto grid size-18 place-items-center rounded-full bg-turq/15 text-turq-700"><Icon name="checkcircle" size={40} /></span>
        <h2 className="mt-6 text-3xl font-extrabold">Votre demande est enregistrée</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">Nous étudions votre besoin et vous transmettons un devis détaillé rapidement. Aucun tarif n&apos;est fixé avant cet échange.</p>
        <p className="mt-5 text-sm text-muted">Référence : <strong className="text-navy">{state.ref}</strong></p>
        {state.preview && <p className="mx-auto mt-5 max-w-md rounded-xl border border-turq/40 bg-turq/10 px-4 py-3 text-sm text-navy">Mode aperçu du site : aucune donnée n&apos;a été transmise. Pour une demande réelle, appelez-nous.</p>}
        <a href={site.phoneHref} className="btn btn-primary mt-8"><Icon name="phone" size={18} />Appeler le {site.phone}</a>
      </div>
    );

  const toggleService = (s: (typeof quoteServices)[number]) => {
    const cur = getValues("services") ?? [];
    setValue("services", cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s], { shouldValidate: true, shouldDirty: true });
  };

  const slide = reduce ? {} : { initial: { opacity: 0, x: 28 * dir }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -28 * dir }, transition: { duration: 0.28, ease: [0.2, 0.7, 0.2, 1] as const } };

  return (
    <div ref={top} className="scroll-mt-28">
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm"><p className="font-display font-bold text-navy">Étape {step + 1} sur {STEPS.length} — {STEPS[step]}</p><p className="text-muted">{Math.round(((step + 1) / STEPS.length) * 100)} %</p></div>
        <div role="progressbar" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step + 1} aria-label="Progression du formulaire" className="mt-2 h-2 overflow-hidden rounded-full bg-glacier">
          <div className="h-full rounded-full bg-linear-to-r from-turq to-deep transition-all duration-500" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
        <ol className="mt-3 hidden justify-between text-xs text-muted sm:flex">{STEPS.map((s, i) => (<li key={s} aria-current={i === step ? "step" : undefined} className={cn("transition-colors", i <= step && "font-semibold text-deep")}>{s}</li>))}</ol>
      </div>

      <form onSubmit={(e) => { if (step !== STEPS.length - 1) { e.preventDefault(); return; } void onSubmit(e); }} noValidate className="relative" aria-label="Demande de devis">
        <Honeypot {...register("website")} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={step} {...slide} className="card p-5 sm:p-8">
            {step === 0 && (
              <fieldset><legend className="text-xl font-bold text-navy">Vous êtes…</legend>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {clientTypes.map((c) => (
                    <label key={c} className={cn("flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition-all hover:border-deep has-focus-visible:outline-3 has-focus-visible:outline-turq", v.clientType === c ? "border-turq bg-turq/8 shadow-soft" : "border-line")}>
                      <input type="radio" name="clientType" value={c} checked={v.clientType === c} onChange={() => setValue("clientType", c, { shouldValidate: true, shouldDirty: true })} className="sr-only" />
                      <span className={cn("grid size-10 place-items-center rounded-lg", v.clientType === c ? "bg-turq text-white" : "bg-glacier text-deep")}><Icon name={clientIcons[c]!} size={20} /></span>
                      <span className="font-semibold text-navy">{c}</span>
                    </label>
                  ))}
                </div>
                {errors.clientType && <p role="alert" className="err mt-3">{errors.clientType.message}</p>}
              </fieldset>
            )}
            {step === 1 && (
              <fieldset><legend className="text-xl font-bold text-navy">Quelle(s) prestation(s) souhaitez-vous ?</legend>
                <p className="mt-1 text-sm text-muted">Plusieurs choix possibles.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {quoteServices.map((s) => { const on = v.services?.includes(s); return (
                    <label key={s} className={cn("flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition-all hover:border-deep has-focus-visible:outline-3 has-focus-visible:outline-turq", on ? "border-turq bg-turq/8 shadow-soft" : "border-line")}>
                      <input type="checkbox" checked={!!on} onChange={() => toggleService(s)} className="sr-only" />
                      <span className={cn("grid size-10 place-items-center rounded-lg", on ? "bg-turq text-white" : "bg-glacier text-deep")}><Icon name={on ? "check" : serviceIcons[s]!} size={20} /></span>
                      <span className="font-semibold text-navy">{s}</span>
                    </label>); })}
                </div>
                {errors.services && <p role="alert" className="err mt-3">{errors.services.message as string}</p>}
              </fieldset>
            )}
            {step === 2 && (
              <div className="grid gap-5">
                <h2 className="text-xl font-bold text-navy">Informations sur l&apos;intervention</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Type de logement" required error={errors.housingType?.message}>{(p) => (<select {...p} {...register("housingType")} defaultValue="" className="input"><option value="" disabled>Choisir…</option><option>Appartement</option><option>Maison</option><option>Studio</option><option>Local / autre</option></select>)}</Field>
                  <Field label="Surface approximative (m²)" error={errors.surface?.message}>{(p) => <input {...p} {...register("surface")} inputMode="numeric" className="input" placeholder="Ex. : 60" />}</Field>
                  <Field label="Ville" required error={errors.city?.message}>{(p) => <input {...p} {...register("city")} className="input" autoComplete="address-level2" />}</Field>
                  <Field label="Code postal" required error={errors.postalCode?.message}>{(p) => <input {...p} {...register("postalCode")} inputMode="numeric" maxLength={5} className="input" autoComplete="postal-code" />}</Field>
                </div>
                <Field label="Description générale du besoin" required error={errors.description?.message} hint="Ne mentionnez aucune information médicale ni concernant des tiers.">{(p) => <textarea {...p} {...register("description")} rows={4} className="input" />}</Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Niveau d'urgence" required error={errors.urgency?.message}>{(p) => (<select {...p} {...register("urgency")} defaultValue="" className="input"><option value="" disabled>Choisir…</option><option>Dès que possible</option><option>Dans la semaine</option><option>Dans le mois</option><option>Pas d&apos;urgence</option></select>)}</Field>
                  <Field label="Date souhaitée" hint="Simple préférence : ce n'est pas une réservation confirmée.">{(p) => <input {...p} {...register("desiredDate")} type="date" className="input" />}</Field>
                </div>
                <fieldset className="field"><legend className="label">Préférence</legend>
                  <div className="flex flex-wrap gap-2">{(["Semaine", "Week-end", "Indifférent"] as const).map((d) => (
                    <label key={d} className={cn("flex min-h-11 cursor-pointer items-center rounded-full border-2 px-5 text-sm font-semibold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-turq", v.dayPreference === d ? "border-turq bg-turq/10 text-navy" : "border-line text-muted hover:border-deep")}><input type="radio" name="dayPreference" value={d} checked={v.dayPreference === d} onChange={() => setValue("dayPreference", d, { shouldDirty: true })} className="sr-only" />{d}</label>))}</div>
                </fieldset>
              </div>
            )}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-bold text-navy">Photographies <span className="text-sm font-medium text-muted">(facultatif)</span></h2>
                <p className="mt-2 rounded-xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-sm text-amber-950"><strong>Important :</strong> ne transmettez ni visages, ni documents médicaux, ni pièces d&apos;identité, ni informations concernant des tiers.</p>
                <label onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); void addFiles(e.dataTransfer.files); }}
                  className={cn("mt-5 grid min-h-44 cursor-pointer place-items-center rounded-2xl border-2 border-dashed p-6 text-center transition-colors has-focus-visible:outline-3 has-focus-visible:outline-turq", drag ? "border-turq bg-turq/10" : "border-[#9cc3d8] bg-glacier hover:border-deep")}>
                  <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(e) => { if (e.target.files) void addFiles(e.target.files); e.target.value = ""; }} />
                  <span><Icon name="camera" size={34} className="mx-auto text-deep" /><span className="mt-3 block font-display font-bold text-navy">Glissez vos photos ici ou touchez pour choisir</span><span className="mt-1 block text-sm text-muted">JPEG, PNG ou WebP · {MAX_FILES} photos maximum · compressées automatiquement, métadonnées supprimées</span></span>
                </label>
                {photoErr && <p role="alert" className="err mt-3">{photoErr}</p>}
                {photos.length > 0 && (
                  <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">{photos.map((p) => (
                    <li key={p.id} className="relative overflow-hidden rounded-xl border border-line">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.url} alt={`Aperçu : ${p.name}`} className="aspect-4/3 w-full object-cover" />
                      <button type="button" onClick={() => removePhoto(p.id)} aria-label={`Supprimer ${p.name}`} className="absolute top-2 right-2 grid size-9 cursor-pointer place-items-center rounded-full bg-navy/85 text-white hover:bg-navy"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
                      <p className="px-2.5 py-1.5 text-xs text-muted">{(p.blob.size / 1024).toFixed(0)} Ko</p>
                    </li>))}</ul>
                )}
              </div>
            )}
            {step === 4 && (
              <div className="grid gap-5">
                <h2 className="text-xl font-bold text-navy">Vos coordonnées</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Nom" required error={errors.lastName?.message}>{(p) => <input {...p} {...register("lastName")} className="input" autoComplete="family-name" />}</Field>
                  <Field label="Prénom" required error={errors.firstName?.message}>{(p) => <input {...p} {...register("firstName")} className="input" autoComplete="given-name" />}</Field>
                  <Field label="Téléphone" required error={errors.phone?.message}>{(p) => <input {...p} {...register("phone")} type="tel" inputMode="tel" className="input" autoComplete="tel" />}</Field>
                  <Field label="Email" required error={errors.email?.message}>{(p) => <input {...p} {...register("email")} type="email" className="input" autoComplete="email" />}</Field>
                </div>
                {v.clientType && v.clientType !== "Particulier" && <Field label="Nom de la structure">{(p) => <input {...p} {...register("organisation")} className="input" autoComplete="organization" />}</Field>}
                <Field label="Message complémentaire" error={errors.message?.message}>{(p) => <textarea {...p} {...register("message")} rows={3} className="input" />}</Field>
                <ConsentField control={control} name="consent" onAfterChange={() => void trigger("consent")} error={errors.consent?.message}>J&apos;accepte que ces informations (et les éventuelles photographies) soient utilisées par OGEP NETTOYAGE pour étudier ma demande et me recontacter, conformément à la <a href="/politique-confidentialite" className="font-semibold text-deep underline" target="_blank">politique de confidentialité</a>.</ConsentField>
              </div>
            )}
            {step === 5 && (
              <div>
                <h2 className="text-xl font-bold text-navy">Vérifiez votre demande</h2>
                <dl className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line text-sm sm:grid-cols-[13rem_1fr]">
                  {([
                    ["Profil", v.clientType], ["Prestation(s)", v.services?.join(", ")], ["Logement", [v.housingType, v.surface && `${v.surface} m²`].filter(Boolean).join(" · ")],
                    ["Lieu", `${v.city ?? ""} ${v.postalCode ?? ""}`], ["Besoin", v.description], ["Urgence", v.urgency], ["Date souhaitée (préférence)", [v.desiredDate || "Non précisée", v.dayPreference].join(" · ")],
                    ["Photographies", photos.length ? `${photos.length} jointe(s)` : "Aucune"], ["Contact", `${v.firstName ?? ""} ${v.lastName ?? ""} — ${v.phone ?? ""} — ${v.email ?? ""}`], ["Structure", v.organisation || "—"],
                  ] as [string, string | undefined][]).map(([k, val]) => (<div key={k} className="contents"><dt className="bg-glacier px-4 py-3 font-semibold text-navy">{k}</dt><dd className="bg-white px-4 py-3 break-words text-ink">{val || "—"}</dd></div>))}
                </dl>
                <p className="mt-4 text-sm text-muted">Aucun prix ni devis contractuel n&apos;est généré automatiquement : nous vous transmettons un devis détaillé après étude de votre demande.</p>
                <div className="mt-4"><FormNotice preview={FORMS_MODE === "preview"} /></div>
                {state.msg && <p role="alert" className="err mt-3">{state.msg}</p>}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className="btn btn-outline disabled:invisible"><Icon name="arrow" size={18} className="rotate-180" />Retour</button>
          {step < STEPS.length - 1 ? (
            <button key="next" type="button" onClick={() => go(step + 1)} className="btn btn-primary">{step === 3 && photos.length === 0 ? "Passer cette étape" : "Continuer"}<Icon name="arrow" size={18} className="arrow" /></button>
          ) : (
            <button key="send" type="submit" disabled={state.s === "sending"} className="btn btn-primary disabled:cursor-wait disabled:opacity-70">{state.s === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}</button>
          )}
        </div>
      </form>
    </div>
  );
}
