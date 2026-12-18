/* eslint-disable @typescript-eslint/no-require-imports -- loaded via --require before the Vitest environment exists */
const undici = require("undici")

// Bun's built-in undici has no interceptors.decompress. jsdom 31 calls it
// while creating the test environment, before setup files run.
if (typeof undici.interceptors?.decompress !== "function") {
  undici.interceptors.decompress = function decompress() {
    return (next) => (opts, handler) => next(opts, handler)
  }
}
