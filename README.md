# OGEP NETTOYAGE — Frontend (phase 1)

Next.js (App Router) · TypeScript strict · Tailwind v4 · Motion · react-hook-form + zod.

**Périmètre : frontend uniquement.** Aucun backend (Supabase, Resend, admin réel) tant que le frontend n'est pas validé.
Les formulaires tournent en **mode aperçu** (`NEXT_PUBLIC_FORMS_MODE=preview`) : l'envoi est simulé, rien n'est transmis.

## Démarrage
    cp .env.example .env.local
    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start
    npx playwright install chromium && npx playwright test

## Variables
- `NEXT_PUBLIC_SITE_URL` : domaine final (sitemap, JSON-LD, QR)
- `NEXT_PUBLIC_GOOGLE_REVIEW_URL` : lien d'avis Google (sinon le QR pointe vers /avis)
- `NEXT_PUBLIC_FORMS_MODE=preview`

## Informations à compléter (marqueurs « [À compléter] » dans le site)
SIRET, adresse légale, hébergeur, médiateur de la consommation, durées de conservation, TVA, lien avis Google, réseaux sociaux, domaine final, nom/logo ATC (validation client), autorisation de publication des photos (`GALLERY_AUTHORIZED` dans `lib/gallery.ts`), photos « après sinistre », logo vectoriel/original (le fichier fourni est rogné en haut).

## Phase 2 (après validation)
Backend (Supabase, Resend), admin, générateur de QR téléchargeable, avis réels.

Site créé par DamCompany.
