/** Marqueur visible d'une information légale/commerciale restant à fournir par le client. */
export function Todo({ children }: { children: React.ReactNode }) {
  return <mark className="rounded-md border border-dashed border-amber-500 bg-amber-100 px-1.5 py-0.5 text-[0.9em] font-semibold text-amber-950">[À compléter : {children}]</mark>;
}
