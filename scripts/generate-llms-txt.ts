/**
 * Régénère public/llms.txt depuis lib/seo/core-facts.ts et lib/seo/llms-content.ts
 * Usage : npx tsx scripts/generate-llms-txt.ts
 */
import { writeFileSync } from "node:fs"
import { join } from "node:path"

import { buildLlmsTxt } from "../lib/seo/llms-content"
import { getSiteUrl } from "../lib/seo/site-url"

const outPath = join(process.cwd(), "public", "llms.txt")
const body = buildLlmsTxt(getSiteUrl())
writeFileSync(outPath, body, { encoding: "utf8" })
console.log(`Wrote ${outPath} (${body.length} bytes)`)