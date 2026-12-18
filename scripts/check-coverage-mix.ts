import { readFileSync } from "node:fs"
import { relative } from "node:path"

type Statement = { start: { line: number; column: number }; end: { line: number; column: number } }

type FileCoverage = {
  statementMap: Record<string, Statement>
  s: Record<string, number>
}

type Report = Record<string, FileCoverage>

const SUITES = ["unit", "integration", "e2e"] as const
type Suite = (typeof SUITES)[number]

const TOTAL_MIN = 0.5
const UNIT_SHARE = 0.7
const INTEGRATION_SHARE = 0.2
const E2E_SHARE = 0.1
const TOLERANCE = 0.08

function load(suite: Suite): Report {
  const path = `coverage/${suite}/coverage-final.json`
  return JSON.parse(readFileSync(path, "utf8")) as Report
}

function keyOf(statement: Statement) {
  return `${statement.start.line}:${statement.start.column}:${statement.end.line}:${statement.end.column}`
}

function indexHits(report: Report) {
  const hits = new Map<string, Set<string>>()
  for (const [file, coverage] of Object.entries(report)) {
    const covered = new Set<string>()
    for (const [id, statement] of Object.entries(coverage.statementMap)) {
      if ((coverage.s[id] ?? 0) > 0) covered.add(keyOf(statement))
    }
    hits.set(file, covered)
  }
  return hits
}

const reports = Object.fromEntries(SUITES.map((suite) => [suite, load(suite)])) as Record<
  Suite,
  Report
>
const hits = Object.fromEntries(
  SUITES.map((suite) => [suite, indexHits(reports[suite])])
) as Record<Suite, Map<string, Set<string>>>

const files = new Set<string>([
  ...Object.keys(reports.unit),
  ...Object.keys(reports.integration),
  ...Object.keys(reports.e2e),
])

let total = 0
let covered = 0
let unitHit = 0
let integrationOnly = 0
let e2eOnly = 0
let overlap = 0

for (const file of files) {
  const statementMap =
    reports.unit[file]?.statementMap ??
    reports.integration[file]?.statementMap ??
    reports.e2e[file]?.statementMap ??
    {}

  for (const statement of Object.values(statementMap)) {
    total += 1
    const id = keyOf(statement)
    const byUnit = hits.unit.get(file)?.has(id) ?? false
    const byIntegration = hits.integration.get(file)?.has(id) ?? false
    const byE2e = hits.e2e.get(file)?.has(id) ?? false
    if (!byUnit && !byIntegration && !byE2e) continue
    covered += 1
    if (byUnit) unitHit += 1
    else if (byIntegration) integrationOnly += 1
    else e2eOnly += 1
    if ([byUnit, byIntegration, byE2e].filter(Boolean).length > 1) overlap += 1
  }
}

const totalRatio = total === 0 ? 0 : covered / total
const unitShare = covered === 0 ? 0 : unitHit / covered
const integrationShare = covered === 0 ? 0 : integrationOnly / covered
const e2eShare = covered === 0 ? 0 : e2eOnly / covered

const summary = {
  statements: total,
  covered,
  totalRatio: Number(totalRatio.toFixed(4)),
  ofCovered: {
    unit: Number(unitShare.toFixed(4)),
    integration: Number(integrationShare.toFixed(4)),
    e2e: Number(e2eShare.toFixed(4)),
  },
  overlappingStatements: overlap,
}

console.log("Coverage mix")
console.log(JSON.stringify(summary, null, 2))

const failures: string[] = []
if (totalRatio < TOTAL_MIN) {
  failures.push(`project coverage ${(totalRatio * 100).toFixed(1)}% is below 50%`)
}

function checkShare(name: string, actual: number, target: number) {
  if (Math.abs(actual - target) > TOLERANCE) {
    failures.push(
      `${name} share ${(actual * 100).toFixed(1)}% is outside ${(target * 100).toFixed(0)}% ± ${TOLERANCE * 100}pp`
    )
  }
}

checkShare("unit", unitShare, UNIT_SHARE)
checkShare("integration", integrationShare, INTEGRATION_SHARE)
checkShare("e2e", e2eShare, E2E_SHARE)

if (failures.length > 0) {
  console.error("\nCoverage gate failed:")
  for (const failure of failures) console.error(`- ${failure}`)
  const lowest = [...files]
    .map((file) => {
      const map =
        reports.unit[file]?.statementMap ??
        reports.integration[file]?.statementMap ??
        reports.e2e[file]?.statementMap ??
        {}
      const count = Object.keys(map).length
      return { file: relative(process.cwd(), file), count }
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)
  console.error("Largest files:", lowest)
  process.exit(1)
}

console.log("Coverage gate passed.")
