/**
 * Contenu page d'accueil - source : cahier des charges client.
 * Mois 3 : intégration UI. Fichier posé dès maintenant comme référence unique.
 */

import { ABONNEMENT_PRO_HT, ABONNEMENT_PRO_LABEL } from "@/lib/cdc/referentiels"
import { SITE_ORG_NAME } from "@/lib/site"

export const hero = {
  titre1Ligne1: "Location de Benne en Île-de-France :",
  titre1Ligne2: "Intervention 24h & Suivi Digital",
  titre2:
    "Commandez votre benne en ligne. Le prix s'affiche avant le paiement, puis un e-mail confirme la demande et un rappel cale la pose.",
  cta: "Commander une benne",
  imageAlt:
    "Camion transportant une benne avec Paris et la Tour Eiffel en arrière-plan",
} as const

/** Bandeau réassurance hero (particulier) — 3 arguments, ordre = affichage carousel / desktop. */
export const heroReassuranceParticulierIconIds = [
  "prix-tout-compris",
  "livraison-24h",
  "benne-adaptee",
] as const

export type HeroReassuranceParticulierIconId =
  (typeof heroReassuranceParticulierIconIds)[number]

export const heroReassuranceParticulier = [
  {
    icone: "prix-tout-compris" satisfies HeroReassuranceParticulierIconId,
    titre: "Prix tout compris",
    corps:
      "Livraison, enlèvement, location et recyclage des déchets. Aucun frais caché.",
  },
  {
    icone: "livraison-24h" satisfies HeroReassuranceParticulierIconId,
    titre: "Livraison sous 24h",
    corps: "Réserver en ligne en 2 minutes ou par téléphone.",
  },
  {
    icone: "benne-adaptee" satisfies HeroReassuranceParticulierIconId,
    titre: "Benne adaptée",
    corps: "Du 3m3 au 30m3, on vous aide à choisir.",
  },
] as const

/** Bandeau réassurance hero (professionnel) — 3 arguments, ordre = affichage carousel / desktop. */
export const heroReassuranceProfessionnelIconIds = [
  "intervention-24h",
  "suivi-commande",
  "interlocuteur-dedie",
] as const

export type HeroReassuranceProfessionnelIconId =
  (typeof heroReassuranceProfessionnelIconIds)[number]

export const heroReassuranceProfessionnel = [
  {
    icone: "intervention-24h" satisfies HeroReassuranceProfessionnelIconId,
    titre: "Intervention sous 24h",
    corps:
      "Ne bloquez plus vos chantiers. Suivez l'arrivée de votre chauffeur en temps réel et planifiez vos rotations en un clic.",
  },
  {
    icone: "suivi-commande" satisfies HeroReassuranceProfessionnelIconId,
    titre: "Traçabilité & Documents Centralisés",
    corps:
      "Retrouvez tous vos bordereaux de suivi, justificatifs de traitement et historiques d'opérations dans votre espace pro, prêts pour vos audits.",
  },
  {
    icone: "interlocuteur-dedie" satisfies HeroReassuranceProfessionnelIconId,
    titre: "Un Interlocuteur pour tous vos déchets",
    corps:
      "Ne jonglez plus entre plusieurs prestataires. Un seul contact dédié coordonne toutes vos évacuations, quelle que soit la nature de vos déchets.",
  },
] as const

/** Section #services - page pro : « Pourquoi nous choisir » (3 cartes). */
export const pourquoiNousChoisirSection = {
  eyebrow: "Pourquoi nous choisir",
  titre: "Pourquoi choisir Core Environnement ?",
  intro:
    "Parce que la gestion de vos déchets ne devrait jamais ralentir vos chantiers ni alourdir votre administratif. Nous allions la réactivité d'un maillage logistique de proximité à la puissance d'un pilotage 100 % digital.",
} as const

export const versoGrilleIconIds = [
  "benne",
  "recycle",
  "shield",
  "construction",
] as const

export type VersoGrilleIconId = (typeof versoGrilleIconIds)[number]

export type VersoGrilleItem = {
  readonly icon: VersoGrilleIconId
  readonly titre: string
  readonly sousTitre: string
}

export const versoLignesIconIds = [
  "contact",
  "terrain",
  "logistique",
  "chrono",
  "transport",
  "carbone",
  "benne",
  "dechetterie",
  "adr",
  "check",
] as const

export type VersoLignesIconId = (typeof versoLignesIconIds)[number]

export type VersoLignesItem = {
  readonly icon: VersoLignesIconId
  readonly titre: string
  readonly description: string
}

export const pourquoiNousChoisir = [
  {
    titre: "Tous vos déchets. Un seul partenaire.",
    sousTitreFront: "Bennes, déchetteries et solutions adaptées à vos chantiers.",
    eyebrowVerso: "01 • Maillage territorial",
    titreVerso: "Une logistique intelligente de proximité",
    versoOverlay: "Intervention garantie < 24h",
    versoLignes: [
      {
        icon: "chrono",
        titre: "Interventions sous 24h",
        description:
          "Pose, rotation ou retrait de benne rapide pour ne jamais bloquer l'avancement de vos équipes.",
      },
      {
        icon: "transport",
        titre: "Coûts de transport maîtrisés",
        description:
          "En limitant les distances d'approche, vous ne payez plus pour des kilomètres inutiles.",
      },
      {
        icon: "carbone",
        titre: "Bilan carbone optimisé",
        description:
          "Moins de kilomètres parcourus à vide, c'est une réduction directe des émissions de CO₂ liées au transport de vos déchets.",
      },
    ] satisfies readonly VersoLignesItem[],
    points: [
      "Bennes 8 à 30 m³ : DIB, gravats, bois, végétaux, plâtres…",
      "Accès déchetteries professionnelles : tarif unique, sans rendez-vous",
      "Déchets dangereux : contenants ADR, CAP et trackdéchets",
      "Débarras chantier, bureaux et locaux sur mesure",
      "Intervention sous 24 h et suivi jusqu'au traitement",
    ],
  },
  {
    titre: "Un interlocuteur dédié, même sur le terrain.",
    sousTitreFront:
      "Un contact qui coordonne vos interventions et peut venir directement sur vos chantiers.",
    eyebrowVerso: "02 • Gestion multi-flux",
    titreVerso: "Un interlocuteur unique pour tous vos flux",
    sousTitreVerso: "Bennes, Déchetteries & Filières ADR",
    versoOverlay: "Bennes, Déchetteries & Filières ADR",
    versoLignes: [
      {
        icon: "benne",
        titre: "Location de bennes",
        description:
          "Toutes capacités (de 3 à 30 m³) pour gravats, DIB, bois, métaux, cartons ou déchets verts.",
      },
      {
        icon: "dechetterie",
        titre: "Accès déchetteries professionnelles",
        description:
          "Profitez immédiatement de tarifs négociés sur un large réseau de déchetteries partenaires, sans avoir à ouvrir de compte dans chaque déchetterie.",
      },
      {
        icon: "adr",
        titre: "Gestion des déchets dangereux",
        description:
          "Conditionnement homologué, transport ADR sécurisé et traitement en filières agréées (amiante, peintures, solvants, huiles, DEEE).",
      },
    ] satisfies readonly VersoLignesItem[],
  },
  {
    titre: "Une benne pleine ? Une rotation en un clic.",
    sousTitreFront:
      "Gérez vos rotations et suivez vos commandes depuis votre espace pro.",
    eyebrowVerso: "03 • Espace Client 24/7",
    titreVerso: "Le pilotage digital et la conformité réglementaire",
    versoIllustration: "/pourquoi-core/espace-client-bsd-trackdechets.png",
    versoIllustrationAlt:
      "Suivi digital des déchets : tablette et interface de gestion sur chantier",
    versoOverlay: "BSD Trackdéchets & Data RSE",
    versoLignes: [
      {
        icon: "check",
        titre: "Suivi opérationnel en temps réel",
        description:
          "Passez vos commandes en quelques clics et visualisez l'état de vos demandes (en cours, planifiées et réalisées) sur l'ensemble de vos sites.",
      },
      {
        icon: "check",
        titre: "Coffre-fort réglementaire",
        description:
          "Téléchargez à tout moment vos Bordereaux de suivi des déchets (BSD), bons de pesée, attestations de valorisation et registre déchets pour vos audits.",
      },
      {
        icon: "check",
        titre: "Statistiques et indicateurs RSE",
        description:
          "Analysez vos performances par chantier et par typologie de déchet (tonnages évacués, nombre de rotations, taux de valorisation matière et énergétique).",
      },
    ] satisfies readonly VersoLignesItem[],
  },
] as const

/** Section #engagements - page /professionnels (comparatif). */
export const professionnelsEngagementsSection = {
  eyebrow: "COMPARATIF OPERATIONNEL",
  titre: "Pourquoi changer vos habitudes de gestion ?",
  intro:
    "Comparez concrètement l'organisation traditionnelle multi-prestataires avec le pilotage centralisé Core Environnement.",
  comparatif: {
    colonnes: {
      enjeux: "Vos enjeux quotidiens",
      traditionnelle: "Gestion traditionnelle",
      core: `Avec ${SITE_ORG_NAME}`,
    },
    lignes: [
      {
        id: "delai-intervention",
        enjeu: "Délai d'intervention",
        traditionnel:
          "Variable selon la disponibilité d'un dépôt unique",
        core: "Sous 24h grâce au maillage de proximité",
      },
      {
        id: "acces-dechetteries",
        enjeu: "Accès déchetteries pro",
        traditionnel:
          "Ouverture de compte locale dans chaque établissement et tarifs publics",
        core: "Accès immédiat sur tout le réseau avec des tarifs négociés",
      },
      {
        id: "dechets-dangereux",
        enjeu: "Déchets dangereux",
        traditionnel: "Nécessite un prestataire spécialisé séparé",
        core: "Intégré à votre gestion globale",
      },
      {
        id: "suivi-interventions",
        enjeu: "Suivi des interventions",
        traditionnel: "Appels téléphoniques et e-mails dispersés",
        core: "Espace client 24/7 (en cours, planifiées, réalisées)",
      },
      {
        id: "documents-tracabilite",
        enjeu: "Documents & Traçabilité",
        traditionnel: "Recherche manuelle des BSD et tickets de pesée",
        core: "100 % centralisés et téléchargeables en un clic",
      },
      {
        id: "facturation",
        enjeu: "Facturation",
        traditionnel: "Multiples factures à réconcilier par fournisseur",
        core: "Facture unique consolidée et ventilée par chantier",
      },
    ],
  },
} as const

/** Archive CDC - détail rédactionnel (non affiché sur la vitrine pro actuelle). */
export const engagements = [
  {
    titre: "Réactivité et intervention en 24h",
    texte:
      "Une rotation à planifier ou une benne pleine à évacuer en urgence ? Notre service logistique assure une intervention rapide sur vos chantiers en Île-de-France. Pour toute commande passée avant midi, un chauffeur intervient dès le lendemain (hors week-ends et jours fériés) pour garantir la continuité de vos travaux.",
  },
  {
    titre: "Transparence et suivi de la commande",
    texte:
      "Après la commande, vous recevez un e-mail de confirmation. Un membre de l'équipe vous rappelle pour caler la pose et reste votre interlocuteur jusqu'à l'enlèvement. Les documents de traçabilité sont transmis lorsqu'ils sont disponibles.",
  },
  {
    titre: "Conformité et traçabilité",
    texte:
      "La gestion des déchets est parfois lourde. On vous simplifie la vie. On édite vos Bordereaux de Suivi de Déchets (BSD) à la demande. Vous êtes couvert vis-à-vis des contrôles, sans passer des heures dans l'administratif.",
  },
  {
    titre: "+90 % de valorisation et recyclage",
    texte:
      "Ne vous contentez plus d'évacuer vos encombrants, transformez-les en ressources. Nous nous engageons à rediriger plus de 90 % des déchets collectés vers des filières de tri et de valorisation agréées en Île-de-France. Qu'il s'agisse de gravats, bois, métaux ou DIB, nous maximisons le taux de recyclage pour réduire l'empreinte carbone de vos chantiers.",
  },
] as const

export const commentCaFonctionne = {
  titre: "Louez votre benne en 3 minutes chrono",
  intro:
    "CORE ENVIRONNEMENT simplifie vos chantiers. Plus besoin d'attendre un devis : commandez votre benne directement sur notre plateforme sécurisée.",
  particulier: {
    titre: "Vous êtes un particulier",
    accroche: "Louez votre benne en quelques clics, sans stress.",
    etapes: [
      "Flux : Choisissez le type de déchets que vous souhaitez évacuer (DIB, gravats, bois, encombrants, etc.).",
      "Volume : Sélectionnez le volume de la benne adaptée à vos besoins.",
      "Date et Lieu : Indiquez la date et l'adresse d'intervention en Île-de-France",
      "Paiement : Réglez votre forfait via notre interface de paiement 100% sécurisée.",
    ],
    suite:
      "Dès la validation, vous recevez un e-mail de confirmation et, si besoin, un message pour choisir votre mot de passe d’espace client. Vous pouvez aussi créer un compte avant de commander pour suivre vos bennes en ligne. Un expert déchets vous recontacte pour valider l’accès et le créneau de pose.",
  },
  professionnel: {
    titre: "Vous êtes un professionnel",
    accroche: "Optimisez la gestion de vos chantiers avec un compte PRO.",
    etapesIntro:
      "Pour bénéficier du paiement différé à 30 jours et d'une facturation centralisée, suivez ces deux étapes :",
    etapesCompte: [
      "Demande de création de compte : Remplissez le formulaire dans votre espace client et joignez vos documents (KBIS de moins de 3 mois et RIB).",
      "Validation sous 24h : Après vérification, votre compte sera activé. Vous recevrez un lien par e-mail pour configurer votre mot de passe et passer vos commandes sur facture.",
    ],
    etapesCommande: [
      "Flux : Choisissez le type de déchets (DIB, gravats, bois, encombrants).",
      "Volume : Sélectionnez la taille de benne adaptée à vos besoins.",
      "Date et Lieu : Indiquez la date et l'adresse d'intervention en Île-de-France",
    ],
    lienClient: "Déjà client ? Identifiez-vous ici",
  },
} as const

export const comptePro = {
  eyebrow: "ESPACE PROFESSIONNEL",
  titre: "Votre compte pro, vos chantiers simplifiés.",
  titreAvant: "Votre compte pro, vos chantiers",
  titreHighlight: "simplifiés.",
  sousTitre:
    "Commandez vos bennes et bénéficiez de modalités adaptées à votre entreprise.",
  description:
    "Compte professionnel CORE ENVIRONNEMENT : commande de bennes, paiement à 30 jours selon dossier, rotations planifiées et interlocuteur dédié en Île-de-France.",
  abonnement: ABONNEMENT_PRO_LABEL,
  ctaPrincipal: "Créer mon compte professionnel",
  ctaConnexion: "Se connecter",
  sansAbonnementObligatoire: "Aucun abonnement obligatoire pour commander.",
  optionDocumentaire: {
    badge: "EN OPTION",
    titre: "Vos justificatifs, accessibles en ligne.",
    texte:
      "Consultez vos documents depuis votre téléphone ou votre ordinateur, sans avoir à les réclamer.",
    prix: `Espace documentaire : ${ABONNEMENT_PRO_HT} € HT/mois/utilisateur.`,
  },
  sections: [
    {
      titre: "Informations Entreprise",
      champs: [
        "Raison Sociale",
        "Numéro SIRET",
        "Code NAF / Activité",
        "Adresse du Siège Social",
      ],
    },
    {
      titre: "Coordonnées de l'interlocuteur",
      champs: [
        "Nom et Prénom",
        "Fonction (Chef de chantier, Acheteur, Gérant...)",
        "Téléphone direct",
        "E-mail professionnel (pour l'envoi des factures et BSD)",
      ],
    },
    {
      titre: "Pièces à joindre (Upload)",
      champs: [
        "Kbis de moins de 3 mois",
        "RIB (Pour les prélèvements ou virements)",
      ],
    },
  ],
  reassurance: {
    titre: "Les avantages de votre compte professionnel",
    mentionAcceptationPaiement:
      "* Sous réserve d'acceptation du dossier par le service financier (réponse en 24 heures max).",
    points: [
      "Paiement à 30 jours : Selon acceptation de votre dossier par notre service financier.",
      "Vos bennes à la demande : Commandez, planifiez vos rotations et organisez vos enlèvements.",
      "Un interlocuteur dédié : Un contact pour coordonner vos interventions et vos différents chantiers.",
    ],
    footer:
      "Une fois le formulaire soumis, notre service financier étudiera votre demande sous 24h. Vous recevrez une confirmation d'ouverture de compte par e-mail.",
  },
  validationAdmin:
    "Validation manuelle : l'admin active soit « paiement CB obligatoire », soit « paiement sur facture » après analyse du dossier.",
} as const

export const faq = [
  {
    categorie: "Logistique et Délais",
    emoji: "🚚",
    questions: [
      {
        q: "Quels sont vos délais de livraison ?",
        r: "Nous livrons nos bennes sous 24h dans toute l'Île-de-France (selon l'heure de commande et les disponibilités). Pour une urgence ou un créneau horaire précis, contactez-nous directement : nous faisons le maximum pour nous adapter à votre planning.",
      },
      {
        q: "Faut-il une autorisation de la mairie pour poser une benne ?",
        r: "Sur terrain privé : Aucune autorisation n'est nécessaire. Sur la voie publique : Une Autorisation d'Occupation Temporaire (AOT) est obligatoire. Nous pouvons vous accompagner dans vos démarches et vous fournir les informations techniques nécessaires.",
      },
      {
        q: "Combien de temps puis-je garder la benne ?",
        r: "La durée standard est de 7 jours, mais elle peut être prolongée selon vos besoins. Nous proposons aussi des solutions longue durée et des rotations régulières pour les chantiers importants.",
      },
    ],
  },
  {
    categorie: "Recyclage et Traçabilité",
    emoji: "♻️",
    questions: [
      {
        q: "Que deviennent les déchets une fois récupérés ?",
        r: "Ils sont acheminés vers le centre de tri agréé le plus proche de votre chantier en Île-de-France. Ils sont triés par catégorie, puis réinjectés dans des filières de valorisation. CORE ENVIRONNEMENT garantit un taux de recyclage minimum de 90%.",
      },
      {
        q: "Fournissez-vous des documents de traçabilité ?",
        r: "Oui. Les documents réglementaires (BSD, bons de pesée, bons d'intervention) sont transmis par l'équipe lorsqu'ils sont disponibles. Le téléchargement en libre-service n'est pas encore ouvert.",
      },
    ],
  },
  {
    categorie: "Guide de Commande et Zones",
    emoji: "📏",
    questions: [
      {
        q: "Quelles sont vos zones d'intervention ?",
        r: "Nous intervenons dans toute l'Île-de-France : Paris (75), Seine-et-Marne (77), Yvelines (78), Essonne (91), Hauts-de-Seine (92), Seine-Saint-Denis (93), Val-de-Marne (94) et Val-d'Oise (95).",
      },
      {
        q: "Comment choisir la bonne taille de benne ?",
        r: "Gravats (Terre, béton, tuiles) : Bennes de 8 m³ ou 10 m³ maximum (pour garantir le levage en toute sécurité). DIB & Encombrants : 8 m³ (petit débarras), 15 à 20 m³ (rénovation complète), 30 m³ (gros volumes légers).",
      },
      {
        q: "Quels déchets sont strictement interdits ?",
        r: "L'amiante, les produits chimiques, solvants, peintures, batteries, bouteilles de gaz et pneus sont interdits dans les bennes classiques. Contactez-nous pour une prise en charge spécifique de ces déchets dangereux.",
      },
    ],
  },
  {
    categorie: "Prix et commande en ligne",
    emoji: "💶",
    questions: [
      {
        q: "Combien coûte une benne 8 m³ en Île-de-France ?",
        r: "Le forfait le plus accessible est la benne 8 m³ gravats propres : dès 330 € HT, soit 396 € TTC pour un particulier. Les autres volumes et types de déchets sont plus élevés. Le montant exact s'affiche dans le tunnel avant validation.",
      },
      {
        q: "Faut-il téléphoner pour connaître le prix ?",
        r: "Non. Indiquez votre adresse et votre type de déchet en ligne : le tarif du forfait choisi s'affiche avant le paiement. Vous pouvez appeler si vous préférez être accompagné.",
      },
      {
        q: "En combien de temps puis-je obtenir un tarif ?",
        r: "En quelques minutes : profil, adresse, type de déchet, choix de la benne, puis récapitulatif. La commande complète est pensée pour rester courte.",
      },
    ],
  },
  {
    categorie: "Paiement et offre PRO",
    emoji: "💳",
    questions: [
      {
        q: "Quelles sont les modalités de paiement ?",
        r: `Les particuliers règlent leur commande en ligne par carte bancaire. Les entreprises ouvrent un compte pro sur /pro : après validation du dossier (KBIS, RIB), l'abonnement espace client (${ABONNEMENT_PRO_LABEL}) s'active via Stripe ; les prestations peuvent être réglées sur facture selon les conditions validées.`,
      },
      {
        q: "Comment rejoindre l'offre professionnelle ?",
        r: "Créez un accès sur /pro, déposez votre dossier entreprise (KBIS, RIB) et attendez la validation sous 24 h. Une fois le compte approuvé, activez l'abonnement espace client puis accédez au dashboard pour vos chantiers.",
      },
    ],
  },
  {
    categorie: "Préparation et Accès",
    emoji: "🛠️",
    questions: [
      {
        q: "Quelles sont les dimensions du camion et l'espace nécessaire ?",
        r: "Nos camions nécessitent un passage d'environ 3 mètres de large et 4 mètres de hauteur. Pour la pose, prévoyez un espace dégagé de 10 à 12 mètres de long. En cas de doute (rue étroite, porche), nos experts font le point avec vous avant l'intervention.",
      },
      {
        q: "Dois-je être présent lors de la pose ou du retrait ?",
        r: "Ce n'est pas obligatoire si l'accès est libre. Cependant, il est fortement conseillé qu'un contact sur place soit joignable par téléphone pour guider le chauffeur et valider la pose.",
      },
      {
        q: 'Peut-on charger la benne au-dessus du bord (le "dôme") ?',
        r: "Non. Pour des raisons de sécurité routière, les déchets ne doivent pas dépasser les bords de la benne (chargement à ras). Un débordement peut entraîner un refus d'enlèvement ou des frais de remise en conformité.",
      },
    ],
  },
  {
    categorie: "Tarification et Imprévus",
    emoji: "💰",
    questions: [
      {
        q: "Qu'est-ce qui est inclus dans le prix ?",
        r: "La transparence est totale : la mise à disposition de la benne, le transport (pose/retrait), le traitement des déchets en centre agréé et l'édition des documents réglementaires (BSD).",
      },
      {
        q: "Y a-t-il des frais supplémentaires pour le poids ?",
        r: "Pour les bennes DIB, un poids limite est défini. Tout tonnage supplémentaire constaté lors de la pesée officielle est facturé au prorata. Pour les gravats propres, le prix est généralement fixe quel que soit le poids.",
      },
      {
        q: "Puis-je modifier ou annuler ma commande ?",
        r: "Oui, sans frais jusqu'à 24h avant l'intervention (jour ouvré). Passé ce délai, si le camion est déjà en route, des frais de déplacement à vide pourront être appliqués.",
      },
    ],
  },
  {
    categorie: "Expertise et Services Plus",
    emoji: "💼",
    questions: [
      {
        q: "Que se passe-t-il si je mélange des déchets interdits ?",
        r: "Le tri est essentiel. Si des polluants (amiante, peinture, pneus) sont découverts en centre de tri, des frais de dépollution importants seront appliqués. En cas de doute, demandez-nous conseil avant de charger !",
      },
      {
        q: "Proposez-vous des bennes spécifiques (portes, chaînes) ?",
        r: "Oui, nous pouvons fournir des bennes avec portes arrière pour faciliter le chargement à la brouette ou des modèles pour accès étroits. Précisez-le lors de votre commande.",
      },
      {
        q: "Pouvez-vous gérer plusieurs chantiers simultanément ?",
        r: "Oui. Un interlocuteur peut suivre plusieurs adresses depuis l'espace client pro, après ouverture et validation du compte sur /pro.",
      },
    ],
  },
] as const

export const espaceClient = {
  abonnement: ABONNEMENT_PRO_LABEL,
  connexion: "Adresse e-mail + mot de passe",
  dashboardVide:
    "Le client arrive sur un dashboard vide et choisit son chantier dans une barre de sélection.",
  reglesAcces:
    "Un email peut être lié à plusieurs chantiers. Un chantier peut être géré par plusieurs emails. L'admin crée ces liens.",
  apresSelection: [
    "Diagramme : tonnage et % par typologie de déchets",
    "Camemberts : % valorisation et % élimination",
    "Bouton vers l'historique des prestations (export Excel/PDF - Mois 2)",
  ],
} as const

/** Parcours particulier - accueil court (hero inchangé). */
export const particulierAccueil = {
  parcours: {
    eyebrow: "Comment ça se passe",
    titre: "Votre location de benne en 4 étapes simples",
    intro:
      "Nos conseillers vous accompagnent de la réservation jusqu'au traitement de vos déchets.",
    cta: "Voir les bennes et les tarifs",
    etapes: [
      {
        num: "01",
        titre: "Choisissez le volume et le type de déchets",
        texte:
          "Sélectionnez vos déchets (gravats, encombrants, déchets verts…), vos dates et le volume adapté à votre projet, de quoi vous éviter jusqu’à 10 allers-retours en déchetterie.",
        lien: {
          label: "Je ne sais pas quelle benne choisir",
          action: "volume-estimator" as const,
        },
      },
      {
        num: "02",
        titre: "Livraison à domicile ou sur voirie",
        texte:
          "Le jour J, le chauffeur vous appelle avant son arrivée pour confirmer votre présence. Il dépose la benne à l’endroit souhaité (pose sur terrain privé, ou sur voirie avec autorisation de mairie).",
      },
      {
        num: "03",
        titre: "Remplissage à votre rythme",
        texte:
          "Prenez le temps de vider votre maison ou d’avancer vos travaux sans pression. Dès que la benne est pleine, programmez son retrait en un clic depuis votre compte ou par téléphone.",
      },
      {
        num: "04",
        titre: "Enlèvement et recyclage en centre agréé",
        texte:
          "Nous venons récupérer la benne et acheminons vos déchets vers des centres de traitement agréés. Vous recevez ensuite un justificatif de suivi garantissant leur valorisation dans le respect des normes.",
      },
    ],
  },
  pourquoi: {
    eyebrow: "Pourquoi Core Environnement",
    titre: "Vos garanties avec Core Environnement",
    cta: "Voir les bennes et les tarifs",
    cartes: [
      {
        id: "suivi",
        titre: "Un forfait tout inclus, zéro surprise",
        texte:
          "Le tarif affiché comprend la livraison, la location sur plusieurs jours, le retrait et le traitement de vos déchets. Vous connaissez le prix exact dès la réservation.",
        image: "/pourquoi-core/forfait-tout-inclus.webp",
      },
      {
        id: "prix",
        titre: "Une présence locale dans toute l’Île-de-France",
        texte:
          "De Paris jusqu’en grande couronne, nous livrons sous 24 h ouvrées dans tous les départements franciliens et vous guidons dans vos démarches d’autorisation en mairie.",
        image: "/pourquoi-core/ile-de-france-proximite.webp",
      },
      {
        id: "valorisation",
        titre: "Vos déchets deviennent des ressources",
        texte: "Au moins 90 % des déchets pris en charge sont valorisés.",
        image: "/pourquoi-core/valorisation-90-pourcent.webp",
      },
    ],
  },
  conseils: {
    eyebrow: "GUIDES ET CONSEILS",
    titre: "Bien préparer votre location de benne",
    intro:
      "Des repères pour choisir votre benne, comprendre votre offre et préparer la livraison.",
    cartes: [
      {
        id: "volume",
        num: "01",
        label: "LE VOLUME",
        titre: "Quelle taille de benne choisir ?",
        texte:
          "Estimez le volume de vos déchets et trouvez une benne adaptée à votre projet.",
        cta: "Estimer mon volume",
        guideLabel: "Consulter le guide des volumes",
        guideHref: "/location-benne/volume",
      },
      {
        id: "dechets",
        num: "02",
        label: "LES DÉCHETS",
        titre: "Quels déchets mettre dans la benne ?",
        texte:
          "Repérez les matériaux acceptés et ceux qui nécessitent une collecte spécifique.",
        cta: "Vérifier mes déchets",
        guideHref: "/location-benne/dechets-acceptes",
      },
      {
        id: "prix",
        num: "03",
        label: "LE PRIX",
        titre: "Que comprend le prix d’une location ?",
        texte:
          "Volume, déchets, poids inclus : les points à comparer pour choisir votre offre.",
        cta: "Comprendre les tarifs",
        guideHref: "/blog/prix-location-benne",
      },
    ],
    accesEncart: {
      titre: "Préparer l’accès et la pose",
      specsTitre: "Espace à prévoir",
      specs: [
        { value: "3 m", detail: "de large" },
        { value: "4 m", detail: "de haut" },
        { value: "10 à 12 m", detail: "pour la pose" },
      ],
      rueTexte: "Dans la rue ? Une autorisation est nécessaire.",
      linkLabel: "Voir les démarches",
      linkHref:
        "https://entreprendre.service-public.gouv.fr/vosdroits/F23509",
    },
    hub: {
      label: "Voir tous les guides et conseils",
      href: "/blog",
    },
    conseiller: {
      titre: "Un doute sur la taille, l’accès ou vos déchets ?",
      texte: "Notre équipe vous aide à faire le bon choix.",
      cta: "Parler à un conseiller",
    },
  },
  idfCommunes: {
    titre: "Zones d'intervention",
    intro:
      "Grâce à notre organisation en circuit court, nous mobilisons le camion disponible au plus près du lieu d'intervention sous 24 h ouvrées, limitant ainsi les trajets à vide et notre empreinte carbone.",
    /** Pills accueil particulier + bandeau local early — pages département `/location-benne/{slug}`. */
    departements: [
      { label: "Paris (75)", slug: "75-paris" },
      { label: "Seine-et-Marne (77)", slug: "77-seine-et-marne" },
      { label: "Yvelines (78)", slug: "78-yvelines" },
      { label: "Essonne (91)", slug: "91-essonne" },
      { label: "Hauts-de-Seine (92)", slug: "92-hauts-de-seine" },
      { label: "Seine-Saint-Denis (93)", slug: "93-seine-saint-denis" },
      { label: "Val-de-Marne (94)", slug: "94-val-de-marne" },
      { label: "Val-d'Oise (95)", slug: "95-val-d-oise" },
      { label: "Eure-et-Loir (28)", slug: "28-eure-et-loir" },
      { label: "Oise (60)", slug: "60-oise" },
    ],
    /** Communes phares hors IDF — pages ville `/location-benne/{slug}`. */
    villesPhares: [
      { label: "Chartres", slug: "chartres", deptCode: "28" },
      { label: "Dreux", slug: "dreux", deptCode: "28" },
      { label: "Beauvais", slug: "beauvais", deptCode: "60" },
      { label: "Compiègne", slug: "compiegne", deptCode: "60" },
      { label: "Creil", slug: "creil", deptCode: "60" },
    ],
  },
  faqTitre: "Vos questions sur la location de benne en Île-de-France",
  faqIntro:
    "Les informations utiles pour choisir votre benne, préparer la livraison et suivre votre commande.",
  switchPro: {
    label: "Vous gérez des chantiers ou des volumes réguliers ?",
    href: "/professionnels",
    link: "Accéder à la page pro",
  },
  switchParticulier: {
    label: "Particulier : commande en ligne en quelques minutes",
    href: "/",
    link: "Accéder à la page particulier",
  },
} as const

/** FAQ courte affichée sur l’accueil particulier (pas de jargon pro). */
export const particulierFaq = [
  {
    q: "Combien coûte une benne pour un particulier ?",
    r: "Le tarif dépend de votre adresse, des déchets et du volume choisi. Renseignez ces informations pour consulter le montant TTC avant le paiement.",
  },
  {
    q: "Comment choisir le volume de ma benne ?",
    r: "L'estimateur disponible dans la commande vous aide à évaluer votre besoin. La nature des déchets et leur poids comptent également dans le choix de la benne.",
    linkLabel: "Voir le guide des volumes",
    linkHref: "/location-benne/volume",
  },
  {
    q: "Quels déchets puis-je mettre dans ma benne ?",
    r: "Les déchets doivent correspondre au type de benne choisi. L'amiante, les produits chimiques et les peintures liquides ne sont pas acceptés dans une benne classique. Consultez notre guide et contactez-nous avant de réserver si vous avez un doute.",
    linkLabel: "Vérifier les déchets acceptés",
    linkHref: "/location-benne/dechets-acceptes",
  },
  {
    q: "Combien de temps puis-je garder la benne ?",
    r: "La durée de location est définie lors de votre commande. Si vous souhaitez conserver la benne plus longtemps, contactez-nous pour connaître les possibilités de prolongation et les éventuels frais supplémentaires.",
  },
  {
    q: "Puis-je faire déposer la benne dans la rue ?",
    r: "Une autorisation est nécessaire pour installer une benne sur la voie publique. Avant de prévoir la livraison, contactez votre mairie pour connaître les démarches et le service compétent pour l'emplacement choisi.",
  },
  {
    q: "À partir de quand puis-je recevoir ma benne ?",
    r: "La livraison est proposée à partir du lendemain de votre commande, selon les disponibilités. Choisissez votre date parmi celles proposées dans le calendrier.",
  },
  {
    q: "Comment réserver ma benne ?",
    r: "Choisissez votre benne, renseignez les informations de livraison et réglez votre commande en ligne. Vous recevez ensuite un e-mail de confirmation. Si vous hésitez sur le volume ou les déchets à évacuer, notre équipe peut vous conseiller par téléphone avant la réservation.",
  },
  {
    q: "Dois-je être présent lors de la livraison ?",
    r: "Votre présence n'est pas obligatoire si l'accès est libre. Prévoyez un contact joignable par téléphone pour guider le chauffeur si nécessaire.",
  },
  {
    q: "Jusqu'où puis-je remplir la benne ?",
    r: "Remplissez la benne sans dépasser le haut des parois et respectez la limite de poids indiquée. Le chargement doit permettre un transport en sécurité.",
  },
] as const

export const professionnelsPage = {
  eyebrow: "Professionnels",
  titre: "Location de benne et gestion des déchets pour vos chantiers",
  intro:
    "Services, volumes, conformité et suivi : l’offre CORE ENVIRONNEMENT pour les entreprises et artisans en Île-de-France. Commande en ligne sans paiement immédiat ou espace pro en préparation.",
} as const

/** Section #temoignages — page /professionnels. */
export const professionnelsTemoignagesSection = {
  eyebrow: "Témoignages clients",
  titre: "Nos clients en parlent mieux que nous",
  intro:
    "Découvrez les retours d'expérience de ceux qui gèrent leurs déchets avec nous au quotidien.",
} as const

/** Section #fonctionnement — Nos solutions opérationnelles (/professionnels). */
export const professionnelsSolutionsOperationnelles = {
  eyebrow: "NOS SOLUTIONS OPÉRATIONNELLES",
  titre: "Des contenants et exutoires adaptés à chaque besoin",
  cta: "Chiffrer mon besoin en 2 min",
  cartes: [
    {
      id: "bennes",
      pill: "Bennes 3 m³ à 30 m³",
      pillVariant: "green",
      titre: "Bennes à chaînes & Ampliroll",
      texte:
        "Contenants de 3 m³ au 30 m³ ouverts, fermés ou avec portes arrière pour accès urbains restreints en petite couronne comme sur les grands chantiers d'Île-de-France.",
    },
    {
      id: "dangereux",
      pill: "Sécurité & ADR",
      pillVariant: "amber",
      titre: "Conditionnement Déchets Dangereux",
      texte:
        "Mise à disposition de fûts, GRV, caisses-palettes et big-bags homologués pour aérosols, solvants, amiante, peintures, huiles et matériels souillés.",
    },
    {
      id: "reporting",
      pill: "Reporting & Audits",
      pillVariant: "slate",
      titre: "Espace Client & Data RSE",
      texte:
        "Consolidation automatique de vos taux de valorisation par chantier, téléchargement des BSD, attestation de valorisation, bons de pesée et justificatifs pour vos DOE.",
    },
  ],
} as const

export type ProfessionnelsSolutionsPillVariant =
  (typeof professionnelsSolutionsOperationnelles.cartes)[number]["pillVariant"]

/** Bloc pass déchetteries pro — page /professionnels (#dechetteries-pro). */
export const professionnelsDechetteriesPassSection = {
  eyebrow: "PASS MULTI-SITES • ARTISANS & ENTREPRISES BTP",
  titre: "Accès Déchetteries Professionnelles à tarifs négociés",
  introAvant:
    "Vos équipes se déplacent d'un chantier à l'autre avec leurs utilitaires ou camions-bennes ? Accédez à notre réseau de déchetteries professionnelles partenaires partout en Île-de-France ",
  introAccent: "sans avoir à ouvrir de compte sur chaque site.",
  introApres:
    " Une seule facture mensuelle ventilée par chantier et tous vos tickets de pesée centralisés dans votre espace client.",
  pills: [
    "Zéro dossier à remplir sur place",
    "Tarifs grands comptes dès le 1er passage",
    "Imputation analytique par chantier",
  ],
  ctaPrimary: {
    label: "Découvrir le pilotage dans Mon espace",
    href: "/login?next=/espace",
  },
  ctaSecondary: {
    label: "Ouvrir un compte Pro",
    href: "/pro",
  },
} as const

export const professionnelsFaqModalitesPaiement =
  "Votre demande professionnelle s’effectue en ligne, sans paiement dans le formulaire. Les modalités de règlement sont précisées avec notre équipe avant confirmation de la prestation."

/** Section #zones-intervention — page /professionnels (hubs département `/location-benne/{slug}`). */
export const professionnelsZonesInterventionSection = {
  titre: "Zones d'intervention",
  intro:
    "Grâce à notre organisation en circuit court, nous mobilisons le camion disponible au plus près du lieu d'intervention sous 24 h ouvrées, limitant ainsi les trajets à vide et notre empreinte carbone.",
  departements: [
    { label: "Paris (75)", href: "/professionnels/location-benne/75-paris", deptCode: "75" },
    {
      label: "Seine-et-Marne (77)",
      href: "/professionnels/location-benne/77-seine-et-marne",
      deptCode: "77",
    },
    { label: "Yvelines (78)", href: "/professionnels/location-benne/78-yvelines", deptCode: "78" },
    { label: "Essonne (91)", href: "/professionnels/location-benne/91-essonne", deptCode: "91" },
    {
      label: "Hauts-de-Seine (92)",
      href: "/professionnels/location-benne/92-hauts-de-seine",
      deptCode: "92",
    },
    {
      label: "Seine-Saint-Denis (93)",
      href: "/professionnels/location-benne/93-seine-saint-denis",
      deptCode: "93",
    },
    {
      label: "Val-de-Marne (94)",
      href: "/professionnels/location-benne/94-val-de-marne",
      deptCode: "94",
    },
    {
      label: "Val-d'Oise (95)",
      href: "/professionnels/location-benne/95-val-d-oise",
      deptCode: "95",
    },
    {
      label: "Eure-et-Loir (28)",
      href: "/professionnels/location-benne/28-eure-et-loir",
      deptCode: "28",
    },
    { label: "Oise (60)", href: "/professionnels/location-benne/60-oise", deptCode: "60" },
  ],
} as const

export const finalCta = {
  eyebrow: "Votre chantier, notre priorité",
  titre: "Prêt à simplifier l'évacuation",
  titreSuite: "de vos déchets ?",
  description:
    "Obtenez votre devis immédiat en ligne ou échangez avec un conseiller sur vos besoins en déchets dangereux et non dangereux.",
  ctaPrimary: "Demander un devis en ligne",
  ctaSecondary: "Nous contacter",
  reassurance: [
    "Intervention sous 24h*",
    "E-mail de confirmation",
    "Traçabilité",
    "Toute l'Île-de-France",
  ],
  footnote: "*Selon disponibilités, hors week-ends et jours fériés.",
  journey: ["Commande", "Livraison", "Collecte", "Valorisation"],
  journeyTagline: "De la commande à la valorisation, un seul interlocuteur.",
} as const

export const espaceClientVitrine = {
  eyebrow: "Bientôt disponible",
  titre: "Le suivi en ligne arrive.",
  titreSuite: "Aujourd'hui, on vous rappelle.",
  description:
    "La commande est confirmée par e-mail. Un membre de l'équipe cale la pose avec vous. L'espace pour consulter les interventions et les documents n'est pas encore ouvert.",
  benefits: [
    "E-mail de confirmation",
    "Rappel pour la pose",
    "Documents transmis par l'équipe",
  ],
  reassurance: "L'aperçu à droite est illustratif. L'accès client n'est pas ouvert.",
  ctaPrimary: "Espace client - bientôt disponible",
  ctaSecondary: "Appeler",
} as const
