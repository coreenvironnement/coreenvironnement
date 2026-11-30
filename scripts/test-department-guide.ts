import { readFileSync } from "node:fs"
import { resolve } from "node:path"

import {
  DEPARTMENT_GUIDE_SLUGS,
  getDepartmentGuideCopy,
  getDepartmentGuideMeta,
} from "../lib/seo/department-guides"
import { getDepartementPages, getLocalPageBySlug, getLocalPageCount } from "../lib/seo/local-pages"

const errors: string[] = []
const counts = getLocalPageCount()

if (counts.total !== 602 || counts.departements !== 10) {
  errors.push("Le nombre de routes SEO existantes a changé.")
}

if (DEPARTMENT_GUIDE_SLUGS.length !== 10) {
  errors.push("Les 10 guides départementaux doivent être définis.")
}

const deptSlugs = getDepartementPages().map((p) => p.slug).sort()
const guideSlugs = [...DEPARTMENT_GUIDE_SLUGS].sort()
if (deptSlugs.join(",") !== guideSlugs.join(",")) {
  errors.push("Les slugs guides ne couvrent pas tous les départements.")
}

for (const slug of DEPARTMENT_GUIDE_SLUGS) {
  const page = getLocalPageBySlug(slug)
  if (!page || page.type !== "departement") {
    errors.push(`${slug}: page département introuvable.`)
    continue
  }
  const copy = getDepartmentGuideCopy(page)
  if (!copy) {
    errors.push(`${slug}: copie du guide absente.`)
    continue
  }
  const meta = getDepartmentGuideMeta(page)
  if (!meta) {
    errors.push(`${slug}: meta du guide absente.`)
    continue
  }
  const blob =
    `${meta.title} ${meta.description} ${copy.lead} ${copy.tarif} ${copy.particuliers} ${copy.professionnels} ${copy.pose}`.toLowerCase()
  if (!meta.title.includes(page.departementNom) || !meta.title.includes("dès 396 € TTC")) {
    errors.push(`${slug}: le titre doit citer le département et le prix TTC.`)
  }
  if (/\bHT\b/.test(meta.title) || /\bHT\b/.test(meta.description)) {
    errors.push(`${slug}: pas de prix HT dans les metas particulier.`)
  }
  if (!meta.description.includes("396")) {
    errors.push(`${slug}: la description doit mentionner le prix d'entrée TTC.`)
  }
  if (!blob.includes("ttc")) {
    errors.push(`${slug}: le montant TTC n’est pas indiqué.`)
  }
  if (blob.includes("autorisation est obligatoire")) {
    errors.push(`${slug}: affirmation d’autorisation obligatoire.`)
  }
}

const meaux = getLocalPageBySlug("meaux")
if (meaux && getDepartmentGuideCopy(meaux)) {
  errors.push("Le guide départemental ne doit pas s’afficher sur une page ville.")
}

const guideSource = readFileSync(
  resolve(process.cwd(), "components/vitrine/vitrine-department-guide.tsx"),
  "utf8",
)
const homeSource = readFileSync(
  resolve(process.cwd(), "components/vitrine/vitrine-home-client.tsx"),
  "utf8",
)

if (/<h1[\s>]/i.test(guideSource)) {
  errors.push("Le guide départemental ne doit ajouter aucun H1.")
}
if (!homeSource.includes('localSeoData?.type === "departement"')) {
  errors.push("Le guide départemental n’est pas branché sur les pages département.")
}

if (errors.length > 0) {
  console.error(errors.join("\n"))
  process.exit(1)
}

console.log("OK guide-departement 10 dept")
