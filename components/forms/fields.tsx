/* eslint-disable react-hooks/refs -- ref RHF transmis au champ natif */
"use client";
import { useId } from "react";
import { useController, type Control, type FieldValues, type Path } from "react-hook-form";
import { cn } from "@/lib/cn";

export function Field({ label, error, hint, required, children, className }: {
  label: string; error?: string; hint?: string; required?: boolean; className?: string;
  children: (p: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; "aria-required"?: boolean }) => React.ReactNode;
}) {
  const id = useId();
  const desc = [error ? `${id}-e` : "", hint ? `${id}-h` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("field", className)}>
      <label htmlFor={id} className="label">{label}{required && <span aria-hidden="true" className="text-turq-700"> *</span>}</label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": desc, "aria-required": required })}
      {hint && !error && <p id={`${id}-h`} className="hint">{hint}</p>}
      {error && <p id={`${id}-e`} role="alert" className="err">{error}</p>}
    </div>
  );
}

/** Honeypot anti-spam : invisible pour les humains, rempli par certains robots. */
export function Honeypot(props: React.ComponentProps<"input">) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>Ne pas remplir<input type="text" tabIndex={-1} autoComplete="off" {...props} /></label>
    </div>
  );
}

export function Consent({ error, children, ...rest }: { error?: string; children: React.ReactNode } & React.ComponentProps<"input">) {
  const id = useId();
  return (
    <div className="field">
      <div className="flex items-start gap-3">
        <input id={id} type="checkbox" aria-invalid={!!error} {...rest} className="mt-1 size-5 shrink-0 cursor-pointer accent-deep" />
        <label htmlFor={id} className="text-sm leading-relaxed text-muted">{children}</label>
      </div>
      {error && <p role="alert" className="err">{error}</p>}
    </div>
  );
}

export function FormNotice({ preview }: { preview: boolean }) {
  if (!preview) return null;
  return (
    <p role="note" className="rounded-xl border border-turq/40 bg-turq/10 px-4 py-3 text-sm text-navy">
      <strong>Aperçu du site :</strong> l&apos;envoi en ligne n&apos;est pas encore branché. Aucune donnée n&apos;est transmise. Pour une demande réelle, appelez le <a className="font-semibold underline" href="tel:+33619368022">06 19 36 80 22</a>.
    </p>
  );
}

/** Case de consentement contrôlée (valeur booléenne fiable côté react-hook-form). */
export function ConsentField<T extends FieldValues>({ control, name, error, children, onAfterChange }: { control: Control<T>; name: Path<T>; error?: string; children: React.ReactNode; onAfterChange?: () => void }) {
  const { field } = useController({ control, name });
  return (
    <Consent checked={!!field.value} onChange={(e) => { field.onChange(e.target.checked); if (onAfterChange) setTimeout(onAfterChange, 0); }} onBlur={field.onBlur} ref={field.ref} error={error}>{children}</Consent>
  );
}
