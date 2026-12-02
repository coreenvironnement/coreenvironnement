/**
 * Vignettes WebP tunnel pro (déchets dangereux) — max 400 px, qualité 78.
 * Usage: node scripts/optimize-pro-waste-images.mjs [dossier sources]
 */
import fs from "fs/promises"
import path from "path"
import { fileURLToPath } from "url"
import sharp from "sharp"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const defaultAssets = path.join(
  path.dirname(root),
  ".cursor",
  "projects",
  "c-Users-redaa-Projects-coreenvironnement",
  "assets"
)

const assetsDir = process.argv[2]
  ? path.resolve(process.argv[2])
  : defaultAssets

const outDir = path.join(root, "public", "images")

/** @type {Array<{ from: string; to: string }>} */
const JOBS = [
  {
    from: "Image_ChatGPT_2_d_c._2026__16_49_02-1-70045ba7-a10e-4467-884b-4a0b4311e1f4.png",
    to: "tunnel-pro-dechet-aerosols-bombes-pression.webp",
  },
  {
    from: "Image_ChatGPT_2_d_c._2026__16_49_04-4-479eae30-c3a5-49c2-bc67-de18ae04eeeb.png",
    to: "tunnel-pro-dechet-emballages-vides-souilles.webp",
  },
  {
    from: "Image_ChatGPT_2_d_c._2026__16_49_02-2-46835719-1dcc-45e9-9080-5d053fe6e8f3.png",
    to: "tunnel-pro-dechet-peintures-colles-vernis.webp",
  },
  {
    from: "Image_ChatGPT_2_d_c._2026__16_49_03-3-47368452-6019-4815-bb0b-a6dcaa6c7f4c.png",
    to: "tunnel-pro-dechet-acides-bases-corrosifs.webp",
  },
  {
    from: "Image_ChatGPT_2_d_c._2026__16_49_04-4-479eae30-c3a5-49c2-bc67-de18ae04eeeb.png",
    to: "tunnel-pro-dechet-solvants-diluants.webp",
  },
  {
    from: "Image_ChatGPT_2_d_c._2026__16_49_02-2-46835719-1dcc-45e9-9080-5d053fe6e8f3.png",
    to: "tunnel-pro-dechet-chiffons-materiels-souilles.webp",
  },
]

async function run() {
  await fs.mkdir(outDir, { recursive: true })
  let ok = true
  for (const job of JOBS) {
    const input = path.join(assetsDir, job.from)
    const output = path.join(outDir, job.to)
    try {
      await sharp(input)
        .resize({ width: 400, withoutEnlargement: true })
        .webp({ quality: 78, effort: 4 })
        .toFile(output)
      const st = await fs.stat(output)
      console.log(`${job.to} — ${Math.round(st.size / 1024)} Ko`)
    } catch (e) {
      ok = false
      console.error(`Échec ${job.from}:`, e.message)
    }
  }
  process.exit(ok ? 0 : 1)
}

run()