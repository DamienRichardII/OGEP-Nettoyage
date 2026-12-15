import { Icon, type IconName } from "./Icon";

export const interventionSteps: { icon: IconName; title: string; text: string }[] = [
  { icon: "phone", title: "Prise de contact", text: "Vous nous exposez votre besoin, par téléphone ou via le formulaire." },
  { icon: "search", title: "Analyse du besoin", text: "Échange et visite du logement si nécessaire." },
  { icon: "file", title: "Devis détaillé", text: "Transmis rapidement, clair et adapté à votre situation." },
  { icon: "calendarcheck", title: "Planification", text: "Nous convenons ensemble d'une date d'intervention." },
  { icon: "sparkles", title: "Intervention", text: "Nettoyage, débarras et/ou remise en état." },
  { icon: "clipboard", title: "Contrôle & suivi", text: "Vérification de la qualité et suivi si nécessaire." },
];

export function Timeline() {
  return (
    <ol className="relative grid gap-8 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
      <span aria-hidden="true" className="tl-line absolute top-7 right-[8%] left-[8%] hidden h-0.5 rounded-full opacity-40 lg:block" />
      {interventionSteps.map((s, i) => (
        <li key={s.title} className="reveal relative flex gap-4 md:block md:text-center" style={{ ["--d" as string]: `${i * 90}ms` }}>
          <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-2 border-turq bg-white text-deep shadow-soft md:mx-auto">
            <Icon name={s.icon} size={24} />
            <span className="absolute -top-1.5 -right-1.5 grid size-6 place-items-center rounded-full bg-navy font-display text-xs font-bold text-white">{i + 1}</span>
          </span>
          <div className="md:mt-4">
            <h3 className="text-base font-bold">{s.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
