import { fileURLToPath } from "node:url"

import { defineConfig } from "vitest/config"

const suite = process.env.COVERAGE_SUITE ?? "all"
const undiciPolyfill = fileURLToPath(
  new URL("./tests/polyfill-undici.cjs", import.meta.url)
)

const coverageInclude = [
  "app/**/*.{ts,tsx}",
  "components/**/*.{ts,tsx}",
  "features/**/*.{ts,tsx}",
  "lib/**/*.{ts,tsx}",
  "config/**/*.{ts,tsx}",
  "constants/**/*.{ts,tsx}",
  "contracts/**/*.{ts,tsx}",
  "providers/**/*.{ts,tsx}",
  "types/**/*.{ts,tsx}",
]

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./", import.meta.url)),
    },
  },
  test: {
    execArgv: ["--require", undiciPolyfill],
    env: {
      NEXT_PUBLIC_PROJECT_ID: "test-project-id",
    },
    coverage: {
      provider: "v8",
      reportsDirectory: `coverage/${suite}`,
      reporter: ["json", "text-summary"],
      include: coverageInclude,
      exclude: ["**/*.d.ts"],
    },
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          environment: "jsdom",
          include: ["tests/unit/**/*.test.ts", "tests/unit/**/*.test.tsx"],
          setupFiles: ["tests/setup.dom.ts", "tests/setup.unit.ts"],
        },
      },
      {
        extends: true,
        test: {
          name: "integration",
          environment: "jsdom",
          include: [
            "tests/integration/**/*.test.ts",
            "tests/integration/**/*.test.tsx",
          ],
          setupFiles: ["tests/setup.dom.ts", "tests/setup.integration.ts"],
        },
      },
      {
        extends: true,
        test: {
          name: "e2e",
          environment: "jsdom",
          include: ["tests/e2e-flows/**/*.test.ts", "tests/e2e-flows/**/*.test.tsx"],
          setupFiles: ["tests/setup.dom.ts", "tests/setup.e2e.ts"],
        },
      },
    ],
  },
})
