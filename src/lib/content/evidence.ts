/** Verified primary sources. Publication and data periods must stay distinct. */
export const EVIDENCE_REVIEWED = "9. September 2026";
export const EVIDENCE = {
  rki: {
    label: "RKI · Panel Gesundheit in Deutschland 2024",
    date: "5. Dezember 2025",
    href: "https://edoc.rki.de/bitstream/handle/176904/13098/JHealthMonit_2025_4_Panel_Depression_Angst.pdf",
  },
  finance: {
    label: "BMG · GKV-Finanzen, 1. Halbjahr 2026",
    date: "4. September 2026",
    href: "https://www.bundesgesundheitsministerium.de/presse/pressemitteilungen/finanzentwicklung-der-gkv-im-1-halbjahr-2026",
  },
  reform: {
    label: "BMG · Bundestagsbeschluss zur GKV-Stabilisierung",
    date: "10. Juli 2026",
    href: "https://www.bundesgesundheitsministerium.de/presse/pressemitteilungen/bundestag-beschliesst-gkv-beitragssatzstabilisierunggesetz-pm-10-07-2026",
  },
  meta: {
    label: "Alamdarloo et al. · npj Digital Medicine",
    date: "29. Mai 2026",
    href: "https://www.nature.com/articles/s41746-026-02820-1",
  },
  limits: {
    label: "Hang et al. · npj Digital Medicine",
    date: "12. Juni 2026",
    href: "https://www.nature.com/articles/s41746-026-02886-x",
  },
  harms: {
    label: "Diel et al. · npj Digital Medicine",
    date: "20. August 2026",
    href: "https://www.nature.com/articles/s41746-026-03054-x",
  },
  wysa: {
    label: "Wysa · Forschung zu einem KI-Gesprächsangebot",
    href: "https://www.wysa.com/clinical-evidence",
  },
  helloBetter: {
    label: "HelloBetter · Forschung zu digitalen Therapieprogrammen",
    href: "https://hellobetter.de/forschung/",
  },
} as const;
