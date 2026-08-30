import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    ignores: [".config/", "dist/"],
  },
  {
    languageOptions: {
      globals: {
        localStorage: "readonly",
      },
    },
    rules: {
      semi: "error",
      "prefer-const": "error",
      "no-unused-vars": "warn",
    },
  },
]);
