/**
 * Vérifie que les URLs absolues de public/llms.txt répondent en HTTP 200.
 * Usage : npx tsx scripts/verify-llms-urls.ts
 */
import { readFileSync } from "node:fs"
import { join } from "node:path"

import { extractLlmsAbsoluteUrls } from "../lib/seo/llms-content"

const llmsPath = join(process.cwd(), "public", "llms.txt")
const body = readFileSync(llmsPath, "utf8")
const urls = extractLlmsAbsoluteUrls(body)

async function main(): Promise<void> {
  const failures: string[] = []
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        headers: { "User-Agent": "CoreEnvironnement-llms-verify/1.0" },
      })
      if (res.status !== 200) {
        failures.push(`${url} → HTTP ${res.status}`)
      }
    } catch (err) {
      failures.push(`${url} → ${err instanceof Error ? err.message : String(err)}`)
    }
  }
  if (failures.length > 0) {
    console.error(failures.join("\n"))
    process.exit(1)
  }
  console.log(`OK ${urls.length} URL(s) llms.txt`)
}

main()