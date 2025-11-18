import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    setupFiles: ["./src/progress-bar/test-setup.ts"],
  },
})
