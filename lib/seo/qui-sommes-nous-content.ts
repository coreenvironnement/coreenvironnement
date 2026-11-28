export const QUI_SOMMES_NOUS_PATH = "/qui-sommes-nous" as const

export const QUI_SOMMES_NOUS_META_TITLE = "Qui sommes-nous"

export const QUI_SOMMES_NOUS_META_DESCRIPTION =
  "Location de bennes, collecte de déchets non dangereux et dangereux : proximité terrain et suivi digital en temps réel pour particuliers et professionnels en Île-de-France."

export const QUI_SOMMES_NOUS_HERO_EYEBROW = "À propos"

export const QUI_SOMMES_NOUS_HERO_TITLE =
  "Core Environnement digitalise et simplifie la gestion de vos déchets en Île-de-France"

export const QUI_SOMMES_NOUS_HERO_INTRO =
  "Location de bennes, collecte de déchets non dangereux et dangereux : nous allions proximité terrain et suivi digital en temps réel pour accompagner les particuliers et les professionnels vers une gestion plus responsable."

const QUI_SOMMES_NOUS_HERO_IMAGE_BASE =
  "/images/core-environnement-solutions-dechets-chantier"

export const QUI_SOMMES_NOUS_HERO_IMAGE = {
  fallback: "/images/core-environnement-solutions-dechets-chantier.png",
  width: 1024,
  height: 576,
  sizes:
    "(max-width: 1023px) min(100vw - 2rem, 28rem), (max-width: 1280px) 42vw, 440px",
  avifSrcSet: [
    `${QUI_SOMMES_NOUS_HERO_IMAGE_BASE}-640.avif 640w`,
    `${QUI_SOMMES_NOUS_HERO_IMAGE_BASE}-960.avif 960w`,
    `${QUI_SOMMES_NOUS_HERO_IMAGE_BASE}.avif 1024w`,
  ].join(", "),
  webpSrcSet: [
    `${QUI_SOMMES_NOUS_HERO_IMAGE_BASE}-640.webp 640w`,
    `${QUI_SOMMES_NOUS_HERO_IMAGE_BASE}-960.webp 960w`,
    `${QUI_SOMMES_NOUS_HERO_IMAGE_BASE}.webp 1024w`,
  ].join(", "),
  alt: "Benne verte Core Environnement sur un chantier en Île-de-France, illustrant la collecte de déchets de chantier.",
} as const

export const QUI_SOMMES_NOUS_VISION_TITLE =
  "Une nouvelle vision de la gestion des déchets en Île-de-France"

export const QUI_SOMMES_NOUS_VISION_INTRO =
  "Longtemps, évacuer des déchets de chantier ou de débarras a rimé avec des délais flous, des trajets inutiles et une paperasse interminable. Nous avons créé Core Environnement pour moderniser ce secteur grâce au digital et au bon sens logistique."

export type QuiSommesNousIconId =
  | "proximite"
  | "carbone"
  | "economie-locale"
  | "suivi-direct"
  | "documents-bsd"
  | "indicateurs"
  | "pro"
  | "particulier"

export const QUI_SOMMES_NOUS_VISION_PILLARS = [
  {
    iconId: "proximite" as const,
    title: "Intervention au plus proche",
    text: "Nous mobilisons la ressource locale à proximité de chez vous ou de vos travaux pour réduire les kilomètres inutiles.",
  },
  {
    iconId: "carbone" as const,
    title: "Bilan carbone allégé",
    text: "Moins de trajets à vide : des rotations plus courtes et une logistique plus sobre pour vos chantiers.",
  },
  {
    iconId: "economie-locale" as const,
    title: "Soutien au territoire",
    text: "Une intervention rapide qui soutient directement l'économie locale francilienne.",
  },
] as const

export const QUI_SOMMES_NOUS_PILOTAGE_TITLE = "Le pilotage de vos collectes en temps réel"

export const QUI_SOMMES_NOUS_PILOTAGE_INTRO =
  "Que vous soyez un particulier ou une entreprise du BTP, vous gardez le contrôle total sur vos opérations depuis votre espace client dédié."

export const QUI_SOMMES_NOUS_PILOTAGE_LOTTIE = {
  src: "/images/comment-marche/docs-sync.json",
  caption: "Synchronisation des documents réglementaires dans l'espace client Core Environnement.",
} as const

export const QUI_SOMMES_NOUS_PILOTAGE_ITEMS = [
  {
    iconId: "suivi-direct" as const,
    title: "Suivi opérationnel en direct",
    text: "Consultez à tout moment la date prévisionnelle d'intervention, l'avancement de vos rotations et les tonnages collectés.",
  },
  {
    iconId: "documents-bsd" as const,
    title: "Documents réglementaires instantanés",
    text: "Téléchargez sans attendre vos bordereaux de suivi des déchets (BSD), votre registre déchets à jour et vos attestations de valorisation.",
  },
  {
    iconId: "indicateurs" as const,
    title: "Indicateurs environnementaux clairs",
    text: "Visualisez directement le taux de valorisation de vos déchets pour mesurer l'impact écologique de vos chantiers.",
  },
] as const

export const QUI_SOMMES_NOUS_EXPERTISE_TITLE =
  "Une expertise complète pour tous vos flux de déchets"

export const QUI_SOMMES_NOUS_EXPERTISE_PRO = {
  iconId: "pro" as const,
  label: "Pour les professionnels",
  text: "Artisans, entreprises du bâtiment, industriels ou collectivités : gérez en toute conformité vos déchets non dangereux (DIB, bois, gravats, métaux) comme vos déchets dangereux (amiante, peintures, solvants, terres polluées) grâce à des filières spécialisées et une traçabilité 100 % conforme à la réglementation.",
} as const

export const QUI_SOMMES_NOUS_EXPERTISE_PARTICULIER = {
  iconId: "particulier" as const,
  label: "Pour les particuliers",
  text: "Rénovation, déménagement, nettoyage de jardin ou débarras : commandez votre benne en quelques clics à un tarif tout compris. Nous vous accompagnons du choix du volume jusqu'à l'évacuation de vos gravats, encombrants ou déchets verts.",
} as const

export const QUI_SOMMES_NOUS_CTA_TITLE =
  "Prêt à simplifier la gestion de vos déchets ?"

export const QUI_SOMMES_NOUS_CTA_INTRO =
  "Particuliers : commandez une benne en ligne. Professionnels : découvrez nos solutions chantier et la conformité réglementaire intégrée à votre espace client."

export const QUI_SOMMES_NOUS_ORDER_CTA_HREF = "/#parcours"