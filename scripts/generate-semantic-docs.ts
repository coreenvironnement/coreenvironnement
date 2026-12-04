/**
 * Régénère docs/semantic-coverage-matrix.md et docs/benchmark-requetes-ia-100.md
 * depuis lib/seo/semantic-coverage.ts
 */
import { writeFileSync } from "node:fs"
import { join } from "node:path"

import {
  CONVERSATIONAL_BENCHMARK_100,
  formatBenchmarkMarkdown,
  formatSemanticMatrixMarkdown,
} from "../lib/seo/semantic-coverage"

const root = process.cwd()

const matrixIntro = `# Matrice couverture sémantique SEO / GEO / AEO

Source unique : \`lib/seo/semantic-coverage.ts\` (régénérer via \`npm run generate:semantic-docs\`).

## Méthodologie

- **Search Console** : aucun export GSC dans le dépôt à ce jour. Lorsqu’il est disponible, croiser requêtes (impressions, CTR, position) avec cette matrice et ajuster les contenus canoniques — pas de pages doublons.
- **Intentions** : transactionnelle, informationnelle, commerciale, locale, professionnelle.
- **Cannibalisation** : une intention principale → une URL ; les longues traînes locales restent sur \`/location-benne/{slug}\`.
- **Objectif business** : demandes qualifiées (commande particulier, demande pro, compte récurrent).

## Matrice

`

writeFileSync(
  join(root, "docs", "semantic-coverage-matrix.md"),
  matrixIntro + formatSemanticMatrixMarkdown(),
  "utf8",
)

writeFileSync(
  join(root, "docs", "benchmark-requetes-ia-100.md"),
  formatBenchmarkMarkdown(),
  "utf8",
)

if (CONVERSATIONAL_BENCHMARK_100.length !== 100) {
  console.error(`Benchmark length ${CONVERSATIONAL_BENCHMARK_100.length}, expected 100`)
  process.exit(1)
}

console.log("Wrote docs/semantic-coverage-matrix.md and docs/benchmark-requetes-ia-100.md")