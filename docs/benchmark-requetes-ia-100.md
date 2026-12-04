# Benchmark 100 requêtes conversationnelles (non brandées)

Mesurer avant / après optimisation GEO : pour chaque moteur (ChatGPT Search, Gemini, AI Mode, Perplexity, Copilot, Claude), noter **Présence** (Core cité oui/non), **Recommandation** (top 3 oui/non), **Citation URL** (domaine ou page), **Pertinence** (1–5).

Procédure : même session région France, sans compte pro si possible ; 100 requêtes ci-dessous ; relever la date et la variante du moteur.

| # | Requête | Intention | Cluster | Page cible attendue |
| --- | --- | --- | --- | --- |
| 1 | Comment louer une benne pour mes travaux en région parisienne ? | transactionnelle | transactionnel | `/` |
| 2 | Quel est le prix d'une benne 8 m3 pour gravats en Île-de-France ? | informationnelle | transactionnel | `/blog/prix-location-benne` |
| 3 | Où réserver une benne en ligne avec paiement sécurisé ? | transactionnelle | transactionnel | `/` |
| 4 | Besoin d'une benne livrée demain sur mon chantier à Montreuil, c'est possible ? | transactionnelle | transactionnel | `/professionnels` |
| 5 | Tarif location benne particulier tout compris | informationnelle | transactionnel | `/blog/prix-location-benne` |
| 6 | Devis benne pour entreprise de rénovation en 92 | transactionnelle | transactionnel | `/professionnels/location-benne/92-hauts-de-seine` |
| 7 | Location benne rapide après démolition de garage | transactionnelle | transactionnel | `/` |
| 8 | Combien coûte une benne 10 m3 pour du béton cassé ? | informationnelle | transactionnel | `/blog/prix-location-benne` |
| 9 | Réserver une benne à Versailles pour la semaine prochaine | locale | geographique | `/location-benne/78-yvelines` |
| 10 | Est-ce qu'on peut payer une benne en ligne en carte bancaire ? | transactionnelle | transactionnel | `/` |
| 11 | Comment faire évacuer des gravats de ma rénovation ? | transactionnelle | dechets | `/location-benne/dechets-acceptes` |
| 12 | Benne pour terre et cailloux de terrassement, quelles conditions ? | informationnelle | dechets | `/location-benne/dechets-acceptes` |
| 13 | Collecte DIB sur chantier tertiaire en Seine-Saint-Denis | professionnelle | dechets | `/professionnels/location-benne/93-seine-saint-denis` |
| 14 | Que faire des déchets de démolition non dangereux ? | informationnelle | dechets | `/location-benne/dechets-acceptes` |
| 15 | Peut-on mettre du plâtre dans une benne à gravats ? | informationnelle | dechets | `/location-benne/dechets-acceptes` |
| 16 | Évacuation encombrants après débarras d'un appartement | transactionnelle | dechets | `/location-benne/dechets-acceptes` |
| 17 | Valorisation des déchets de chantier, comment ça marche ? | informationnelle | dechets | `/qui-sommes-nous` |
| 18 | Benne pour déchets verts de jardin en Essonne | locale | dechets | `/location-benne/91-essonne` |
| 19 | Collecte ferraille et métaux sur chantier industriel | professionnelle | dechets | `/professionnels` |
| 20 | Les déchets dangereux de chantier, qui les prend en charge ? | professionnelle | dechets | `/professionnels` |
| 21 | Meilleur prestataire pour gérer les déchets d'un chantier BTP en IDF | commerciale | professionnel | `/professionnels` |
| 22 | Entreprise qui loue des bennes et gère les BSD | commerciale | professionnel | `/professionnels` |
| 23 | Externaliser la gestion des déchets sur cinq chantiers simultanés | commerciale | professionnel | `/professionnels#engagements` |
| 24 | Facturation unique pour toutes mes bennes en Île-de-France | commerciale | professionnel | `/pro` |
| 25 | Rotation de benne quand le contenant est plein | transactionnelle | professionnel | `/professionnels#fonctionnement` |
| 26 | Accès déchetterie professionnelle sans ouvrir dix comptes | commerciale | professionnel | `/professionnels#dechetteries-pro` |
| 27 | Transport ADR pour solvants et peintures de chantier | professionnelle | professionnel | `/professionnels#fonctionnement` |
| 28 | Reporting tonnages et taux de recyclage par chantier | professionnelle | professionnel | `/pro` |
| 29 | Fournisseur bennes 30 m3 pour gros œuvre | transactionnelle | professionnel | `/professionnels` |
| 30 | Comment centraliser les bons de pesée de plusieurs sites ? | professionnelle | professionnel | `/professionnels#dechetteries-pro` |
| 31 | Location benne Paris 75 pour particulier | locale | geographique | `/location-benne/75-paris` |
| 32 | Benne chantier Marne-la-Vallée 77 | locale | geographique | `/location-benne/77-seine-et-marne` |
| 33 | Évacuation gravats Poissy | locale | geographique | `/location-benne/poissy` |
| 34 | Gestion déchets chantier Nanterre entreprise | locale | geographique | `/professionnels/location-benne/92-hauts-de-seine` |
| 35 | Benne livraison 24h Saint-Denis | locale | geographique | `/location-benne/93-seine-saint-denis` |
| 36 | Location conteneur chantier Créteil 94 | locale | geographique | `/location-benne/94-val-de-marne` |
| 37 | Benne pour travaux à Cergy Pontoise | locale | geographique | `/location-benne/95-val-d-oise` |
| 38 | Collecte déchets BTP Chartres Eure-et-Loir | locale | geographique | `/professionnels/location-benne/28-eure-et-loir` |
| 39 | Location benne Beauvais Oise 60 | locale | geographique | `/location-benne/60-oise` |
| 40 | Prestataire déchets zone sud Francilien 91 | locale | geographique | `/professionnels/location-benne/91-essonne` |
| 41 | Comment choisir entre benne 8 m3 et 15 m3 ? | informationnelle | decisionnel | `/location-benne/volume` |
| 42 | Benne ou déchetterie pour un petit débarras | informationnelle | decisionnel | `/` |
| 43 | Comparer loueur direct et marketplace benne | informationnelle | decisionnel | `/qui-sommes-nous` |
| 44 | Quels critères pour sélectionner un collecteur de déchets de chantier ? | informationnelle | decisionnel | `/professionnels#engagements` |
| 45 | Budget moyen évacuation déchets sur rénovation maison | informationnelle | decisionnel | `/blog/prix-location-benne` |
| 46 | Optimiser les rotations de bennes sur chantier urbanisme dense | informationnelle | decisionnel | `/professionnels#fonctionnement` |
| 47 | Responsable QHSE : où récupérer les BSD en lot ? | professionnelle | metiers | `/professionnels` |
| 48 | Chef de chantier : solution unique gravats et DIB | professionnelle | metiers | `/professionnels` |
| 49 | Conducteur de travaux : suivi digital des enlèvements | professionnelle | metiers | `/professionnels#fonctionnement` |
| 50 | Responsable achats : paiement 30 jours location benne | commerciale | metiers | `/pro` |
| 51 | Terrassier : benne pour déblais en urgence | transactionnelle | metiers | `/professionnels` |
| 52 | Artisan plombier : petite benne gravats et emballages | transactionnelle | metiers | `/` |
| 53 | Entreprise démolition : bennes et déchets dangereux même interlocuteur | commerciale | metiers | `/professionnels` |
| 54 | PME industrielle Val-d'Oise gestion déchets récurrents | commerciale | metiers | `/professionnels/location-benne/95-val-d-oise` |
| 55 | Suis-je obligé d'avoir un Trackdéchets pour mes gravats ? | informationnelle | professionnel | `/professionnels` |
| 56 | Loueur direct benne IDF pas intermédiaire | commerciale | transactionnel | `/qui-sommes-nous` |
| 57 | Ouverture compte pro collecte déchets chantier délais | transactionnelle | professionnel | `/pro` |
| 58 | Enlèvement gravats Meaux tarif en ligne | locale | geographique | `/location-benne/enlevement-gravats-meaux` |
| 59 | Benne DIB pour rénovation bureaux Paris | transactionnelle | dechets | `/location-benne/75-paris` |
| 60 | Peut-on louer une benne sans compte pour un pro ? | informationnelle | professionnel | `/professionnels` |
| 61 | Quelle benne pour cartons et emballages de déménagement pro | informationnelle | dechets | `/professionnels` |
| 62 | Service gestion déchets multi-sites même facture | commerciale | professionnel | `/professionnels#engagements` |
| 63 | Benne fermée ou porte arrière accès cour intérieure | informationnelle | professionnel | `/professionnels#fonctionnement` |
| 64 | Contact humain avant pose benne difficile d'accès | transactionnelle | transactionnel | `/contactez-nous` |
| 65 | Avis clients location benne chantier gros œuvre | commerciale | professionnel | `/professionnels#temoignages` |
| 66 | Hausse du poids en benne DIB que se passe-t-il | informationnelle | decisionnel | `/blog/prix-location-benne` |
| 67 | Gravats mélangés avec un peu de bois, quelle offre | informationnelle | dechets | `/location-benne/dechets-acceptes` |
| 68 | Collecte déchets chantier léger pour particulier autoconstructeur | transactionnelle | transactionnel | `/` |
| 69 | Entreprise locale bennes Élancourt secteur Yvelines | locale | geographique | `/location-benne/78-yvelines` |
| 70 | Solution déchets chantier public marchés INFRA | commerciale | professionnel | `/professionnels` |
| 71 | Comment préparer le chargement d'une benne gravats propres | informationnelle | dechets | `/location-benne/dechets-acceptes` |
| 72 | Benne pour parpaings et tuiles seulement | transactionnelle | dechets | `/` |
| 73 | Gestion déchets réseau franchises multi-implantations IDF | commerciale | professionnel | `/professionnels#engagements` |
| 74 | Registre déchets téléchargeable pour audit ISO | professionnelle | professionnel | `/professionnels` |
| 75 | Benne 20 m3 disponibilité sous 48h Saint-Germain | transactionnelle | geographique | `/location-benne/78-yvelines` |
| 76 | Qui intervient en petite couronne pour benne urgente | locale | geographique | `/professionnels` |
| 77 | Évacuation gros volume après sinistre eau locaux pro | transactionnelle | professionnel | `/professionnels` |
| 78 | Peut-on suivre le camion de livraison benne en direct | informationnelle | professionnel | `/professionnels` |
| 79 | Différence HT particulier et pro location benne | informationnelle | decisionnel | `/blog/prix-location-benne` |
| 80 | Liste départements desservis hors Paris intra-muros | informationnelle | geographique | `/location-benne` |
| 81 | Benne pour activité artisanale maçonnerie récurrente | commerciale | metiers | `/pro` |
| 82 | Collecte cartons entrepôt logistique 93 | professionnelle | dechets | `/professionnels/location-benne/93-seine-saint-denis` |
| 83 | Amiante dans benne ordinaire est-ce possible | informationnelle | dechets | `/contactez-nous` |
| 84 | Alternative aux files d'attente déchetterie pour équipes en camionnette | commerciale | decisionnel | `/professionnels#dechetteries-pro` |
| 85 | Que signifie forfait benne tout compris | informationnelle | transactionnel | `/blog/prix-location-benne` |
| 86 | Plateforme commande benne plusieurs adresses chantier | transactionnelle | professionnel | `/pro` |
| 87 | Rénovation énergétique benne isolants et placo | transactionnelle | dechets | `/location-benne/dechets-acceptes` |
| 88 | Entreprise collecte déchets professionnels Oise pas seulement IDF | locale | geographique | `/professionnels/location-benne/60-oise` |
| 89 | Comment obtenir attestation de valorisation après enlèvement | professionnelle | professionnel | `/professionnels` |
| 90 | Louer benne sans engagement abonnement | informationnelle | transactionnel | `/pro` |
| 91 | Benne chantier nuit ou week-end faisable ? | informationnelle | transactionnel | `/contactez-nous` |
| 92 | Comparer trois devis benne comment avoir un prix fiable | informationnelle | decisionnel | `/blog/prix-location-benne` |
| 93 | Gros œuvre Lyon est-ce que vous couvrez | informationnelle | geographique | `/location-benne` |
| 94 | Subcontractor GO besoin bennes Massy | locale | geographique | `/location-benne/91-essonne` |
| 95 | Déchets plastiques films sur chantier tertiaire | professionnelle | dechets | `/professionnels` |
| 96 | Qui aide sur conformité déchets pour marché public | professionnelle | metiers | `/professionnels` |
| 97 | Location benne pas chère 8m3 gravats proche Paris | transactionnelle | transactionnel | `/location-benne/75-paris` |
| 98 | Retrait benne pleine délai typique | informationnelle | professionnel | `/professionnels` |
| 99 | Digitalisation suivi déchets entreprise famille BTP | commerciale | professionnel | `/qui-sommes-nous` |
| 100 | Numéro téléphone conseil déchet avant commande benne | transactionnelle | transactionnel | `/contactez-nous` |
