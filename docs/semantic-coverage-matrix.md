# Matrice couverture sémantique SEO / GEO / AEO

Source unique : `lib/seo/semantic-coverage.ts` (régénérer via `npm run generate:semantic-docs`).

## Méthodologie

- **Search Console** : aucun export GSC dans le dépôt à ce jour. Lorsqu’il est disponible, croiser requêtes (impressions, CTR, position) avec cette matrice et ajuster les contenus canoniques — pas de pages doublons.
- **Intentions** : transactionnelle, informationnelle, commerciale, locale, professionnelle.
- **Cannibalisation** : une intention principale → une URL ; les longues traînes locales restent sur `/location-benne/{slug}`.
- **Objectif business** : demandes qualifiées (commande particulier, demande pro, compte récurrent).

## Matrice

| Intention | Mots-clés types | Page canonique | Potentiel commercial | Lacunes |
| --- | --- | --- | --- | --- |
| transactionnelle | location de benne, louer une benne, benne à louer | `/` | moyen | Longues traînes locales sur /location-benne/{commune} ; ne pas cannibaliser l’accueil sur les requêtes géo. |
| transactionnelle | location de benne en ligne, réserver une benne en ligne, commander benne internet | `/` | moyen | Même intention que l’accueil ; les hubs geo renvoient vers le tunnel avec adresse pré-remplie. |
| informationnelle | prix location benne, tarif location benne, coût location benne | `/blog/prix-location-benne` | entrant | Article éducatif ; conversion via estimateur et tunnel. Ne pas dupliquer un second guide prix. |
| transactionnelle | devis location benne, devis benne chantier | `/professionnels` | élevé | B2C : montant immédiat dans le tunnel plutôt que devis PDF ; B2B : demande HT sans paiement en ligne. |
| transactionnelle | location benne rapide, livraison benne 24h, benne sous 24 h | `/professionnels` | élevé | Pages longue traîne /location-benne/livraison-24h-{ville} en support local ; engagement lendemain hors WE/jours fériés (vitrine pro). |
| transactionnelle | évacuation de gravats, enlèvement gravats, benne gravats | `/location-benne/dechets-acceptes` | moyen | Intentions locales : pages /location-benne/enlevement-gravats-{ville} ou gravats-{ville}. |
| professionnelle | collecte déchets de chantier, gestion déchets chantier, évacuation déchets travaux | `/professionnels` | élevé | Cœur offre B2B ; éviter de positionner l’accueil particulier sur ces requêtes. |
| transactionnelle | évacuation béton, évacuation terre, benne terre excavée | `/location-benne/dechets-acceptes` | moyen | Terre : vérifier acceptation explicite au tunnel ; pas de page « terre » isolée pour limiter la cannibalisation. |
| professionnelle | déchets de démolition, DIB chantier, DND collecte, déchets industriels banals | `/professionnels` | élevé | DND : filières dangereuses sur étude ; tunnel particulier exclut strictement les DND des mélanges. |
| transactionnelle | encombrants benne, évacuation encombrants, débarras benne | `/location-benne/dechets-acceptes` | moyen | Longue traîne encombrants-{ville} ; DEEE et piles hors benne standard. |
| informationnelle | valorisation des déchets, traitement des déchets chantier, recyclage gravats | `/qui-sommes-nous` | entrant | Pas de page « RSE » dédiée ; indicateurs détaillés dans l’espace pro pour clients. |
| commerciale | prestataire gestion déchets BTP, entreprise collecte déchets professionnels, fournisseur bennes chantier | `/professionnels` | élevé | Requête nationale générique : ancrer sur preuves locales IDF + 28 + 60. |
| commerciale | externalisation gestion déchets, gestion centralisée déchets, gestion multi-chantiers | `/professionnels#engagements` | élevé | Comparatif intégré ; pas de page « externalisation » séparée. |
| transactionnelle | rotation de bennes, évacuation gros volumes, benne 30 m3 chantier | `/professionnels#fonctionnement` | élevé | Volumes >30 m³ ou hors catalogue : contact. |
| professionnelle | BSD déchets, Trackdéchets, traçabilité réglementaire déchets, bordereau suivi déchets | `/professionnels` | élevé | Pas de contenu juridique exhaustif ; renvoi conformité + espace documentaire. |
| commerciale | facturation centralisée déchets, reporting environnemental chantier, indicateurs RSE déchets | `/pro` | élevé | Reporting détaillé lié au compte pro ; ne pas promettre de reporting sans espace client. |
| commerciale | déchetterie professionnelle, accès déchetterie pro tarif négocié, alternative déchetterie chantier | `/professionnels#dechetteries-pro` | élevé | Distinct de la location benne ; même compte pour pilotage. |
| locale | location benne Île-de-France, benne région parisienne, gestion déchets IDF | `/location-benne` | moyen | Hub index ; requêtes ville → pages communales canoniques. |
| locale | location benne Paris (75), benne 75, évacuation gravats 75 | `/location-benne/75-paris` | moyen | Miroir pro : /professionnels/location-benne/75-paris pour intentions B2B. |
| locale | location benne Seine-et-Marne (77), benne 77, évacuation gravats 77 | `/location-benne/77-seine-et-marne` | moyen | Miroir pro : /professionnels/location-benne/77-seine-et-marne pour intentions B2B. |
| locale | location benne Yvelines (78), benne 78, évacuation gravats 78 | `/location-benne/78-yvelines` | moyen | Miroir pro : /professionnels/location-benne/78-yvelines pour intentions B2B. |
| locale | location benne Essonne (91), benne 91, évacuation gravats 91 | `/location-benne/91-essonne` | moyen | Miroir pro : /professionnels/location-benne/91-essonne pour intentions B2B. |
| locale | location benne Hauts-de-Seine (92), benne 92, évacuation gravats 92 | `/location-benne/92-hauts-de-seine` | moyen | Miroir pro : /professionnels/location-benne/92-hauts-de-seine pour intentions B2B. |
| locale | location benne Seine-Saint-Denis (93), benne 93, évacuation gravats 93 | `/location-benne/93-seine-saint-denis` | moyen | Miroir pro : /professionnels/location-benne/93-seine-saint-denis pour intentions B2B. |
| locale | location benne Val-de-Marne (94), benne 94, évacuation gravats 94 | `/location-benne/94-val-de-marne` | moyen | Miroir pro : /professionnels/location-benne/94-val-de-marne pour intentions B2B. |
| locale | location benne Val-d'Oise (95), benne 95, évacuation gravats 95 | `/location-benne/95-val-d-oise` | moyen | Miroir pro : /professionnels/location-benne/95-val-d-oise pour intentions B2B. |
| locale | location benne Eure-et-Loir (28), benne 28, évacuation gravats 28 | `/location-benne/28-eure-et-loir` | moyen | Miroir pro : /professionnels/location-benne/28-eure-et-loir pour intentions B2B. |
| locale | location benne Oise (60), benne 60, évacuation gravats 60 | `/location-benne/60-oise` | moyen | Miroir pro : /professionnels/location-benne/60-oise pour intentions B2B. |
| professionnelle | benne chantier Paris (75), collecte déchets BTP 75 | `/professionnels/location-benne/75-paris` | élevé | Ne pas fusionner avec page particulière du même département. |
| professionnelle | benne chantier Seine-et-Marne (77), collecte déchets BTP 77 | `/professionnels/location-benne/77-seine-et-marne` | élevé | Ne pas fusionner avec page particulière du même département. |
| professionnelle | benne chantier Yvelines (78), collecte déchets BTP 78 | `/professionnels/location-benne/78-yvelines` | élevé | Ne pas fusionner avec page particulière du même département. |
| professionnelle | benne chantier Essonne (91), collecte déchets BTP 91 | `/professionnels/location-benne/91-essonne` | élevé | Ne pas fusionner avec page particulière du même département. |
| professionnelle | benne chantier Hauts-de-Seine (92), collecte déchets BTP 92 | `/professionnels/location-benne/92-hauts-de-seine` | élevé | Ne pas fusionner avec page particulière du même département. |
| professionnelle | benne chantier Seine-Saint-Denis (93), collecte déchets BTP 93 | `/professionnels/location-benne/93-seine-saint-denis` | élevé | Ne pas fusionner avec page particulière du même département. |
| professionnelle | benne chantier Val-de-Marne (94), collecte déchets BTP 94 | `/professionnels/location-benne/94-val-de-marne` | élevé | Ne pas fusionner avec page particulière du même département. |
| professionnelle | benne chantier Val-d'Oise (95), collecte déchets BTP 95 | `/professionnels/location-benne/95-val-d-oise` | élevé | Ne pas fusionner avec page particulière du même département. |
| professionnelle | benne chantier Eure-et-Loir (28), collecte déchets BTP 28 | `/professionnels/location-benne/28-eure-et-loir` | élevé | Ne pas fusionner avec page particulière du même département. |
| professionnelle | benne chantier Oise (60), collecte déchets BTP 60 | `/professionnels/location-benne/60-oise` | élevé | Ne pas fusionner avec page particulière du même département. |
| informationnelle | choisir prestataire gestion déchets, comparer solutions collecte déchets chantier | `/professionnels#engagements` | entrant | Contenu comparatif, pas d’annuaire concurrents. |
| informationnelle | coût évacuation déchets chantier, budget déchets BTP | `/blog/prix-location-benne` | entrant | B2B : tarifs HT projet par adresse ; article orienté particulier. |
| informationnelle | choisir volume benne, quelle taille de benne, benne 8 ou 10 m3 | `/location-benne/volume` | entrant | Pas de second guide volume. |
| commerciale | alternative déchetterie, éviter files déchetterie, benne ou déchetterie | `/` | moyen | Particulier : benne à domicile ; pro : pass déchetteries — ne pas confondre les deux parcours. |
| informationnelle | optimisation logistique chantier déchets, planning rotation benne | `/professionnels#fonctionnement` | élevé | Pas de livre blanc séparé. |
| professionnelle | responsable achats déchets chantier, responsable QHSE déchets, responsable environnement BTP | `/professionnels` | élevé | Pas de landing par persona ; même page avec arguments conformité. |
| professionnelle | conducteur de travaux benne, chef de chantier évacuation déchets | `/professionnels#temoignages` | élevé | Preuves : témoignages Léon Grosse, NGE, GCC publiés. |
| transactionnelle | entreprise démolition benne, terrassier évacuation déblais, artisan maçon gravats | `/professionnels` | élevé | Artisans aussi en B2C sur petits volumes via accueil. |
| commerciale | déchets industriels collecte, industriel benne IDF | `/professionnels` | élevé | Pas de filière « industriel » distincte du tunnel DIB/DND ; étude pour hors catalogue. |
| transactionnelle | réservation de benne, réserver benne travaux | `/location-benne` | moyen | Entrée geo puis tunnel ; éviter doublon meta avec accueil. |
