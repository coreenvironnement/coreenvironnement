# Proposition de mesure GEO (moteurs conversationnels) — RGPD

Objectif : estimer le trafic et les conversions issus de ChatGPT, Perplexity, Gemini, Copilot et Claude, sans dégrader la vie privée ni bloquer les robots légitimes.

## Principes

1. **Pas de fingerprinting** ni recoupement avec des données tierces sans base légale claire.
2. **Mesure agrégée** par défaut ; pas d’identification nominative des visiteurs.
3. **Cohérence** avec la politique cookies / CMP existante (si un outil analytics est déjà déployé, étendre la config plutôt qu’ajouter un second tracker).
4. **Ne pas utiliser le GEO comme prétexte** pour bloquer les crawlers IA dans `robots.txt` tant que l’objectif produit reste la visibilité.

## Signaux d’attribution (heuristiques)

Les référents et user-agents évoluent ; traiter chaque signal comme une **indication**, pas une preuve.

| Source (indicative) | Signaux typiques |
|---------------------|------------------|
| ChatGPT / OpenAI | `Referer` contenant `chat.openai.com`, `chatgpt.com` ; parfois absence de referer + landing directe sur URL citée |
| Perplexity | `Referer` : `perplexity.ai` |
| Gemini | `Referer` : `gemini.google.com` |
| Copilot | `Referer` : `copilot.microsoft.com`, `bing.com/chat` |
| Claude | `Referer` : `claude.ai` |

**Complément utile** : paramètre UTM optionnel sur les liens partagés manuellement (`utm_source=perplexity&utm_medium=referral`) — uniquement sur campagnes maîtrisées, pas injecté côté site pour tous les visiteurs.

## Implémentation recommandée (côté serveur)

1. **Middleware ou route analytics interne** (log structuré) :
   - Horodatage, chemin, `referer` (domaine uniquement), user-agent (tronqué), flag `geo_candidate` si referer OU UA correspond à une liste maintenue.
   - **Ne pas** logger l’IP complète : hacher IP + sel journalier pour déduplication des sessions agrégées, ou ne pas stocker l’IP.
2. **Événement de conversion** (existant tunnel commande / demande pro) :
   - Reporter le même flag `geo_candidate` + `conversion_type` (`commande_particulier`, `demande_pro`, etc.) dans un événement serveur déjà émis (webhook, CRM, base commandes).
3. **Tableau de bord** : agrégation quotidienne par source candidate + landing page + taux de conversion vs trafic organique classique.

## Liste de référents (à versionner)

Fichier config `lib/analytics/geo-referrers.ts` (exemple) :

```ts
export const GEO_REFERRER_HOSTS = [
  "chat.openai.com",
  "chatgpt.com",
  "perplexity.ai",
  "gemini.google.com",
  "copilot.microsoft.com",
  "claude.ai",
] as const
```

Révision trimestrielle ; pas de blocage automatique sur ces domaines.

## CMP / consentement

- Si **analytics sans cookies** (mesure serveur agrégée) : documenter dans la politique de confidentialité comme mesure d’audience technique.
- Si **GA4 / Plausible / Matomo** : créer une dimension personnalisée `traffic_geo_likely` remplie uniquement après consentement analytics, via tag côté serveur (GTM server-side) ou import des logs.

## KPIs

- Sessions avec `geo_candidate = true` / sessions totales.
- Taux de conversion par segment GEO vs SEO organique.
- Pages d’atterrissage les plus citées (accueil, `/professionnels`, hubs départements).
- Évolution après enrichissement `llms.txt` et `#core-facts` (corrélation, pas causalité).

## Non-objectifs

- Pas de paywall ou contenu différent pour les bots.
- Pas de JSON-LD ou HTML réservés aux crawlers IA uniquement.

## Prochaines étapes (si validation produit)

1. Valider la base légale et la mention dans la politique confidentialité.
2. Implémenter le log serveur + agrégation (1 PR dédiée, hors périmètre SEO contenu).
3. Après 4–8 semaines, comparer tendances avec Search Console et demandes entrantes qualifiées (téléphone / formulaire pro).