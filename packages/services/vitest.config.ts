import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["haivivi/**/*.test.ts"],
    exclude: ["**/node_modules/**", "tests/**"],
    passWithNoTests: true,
  },
});
