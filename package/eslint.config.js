// @ts-check
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";

/** @type {import('typescript-eslint').ConfigArray} */
export default [
  {
    ignores: [
      "eslint.config.*s",
      "esbuild.config.*s",
      "jest.config.*s",
      "component-gallery/**",
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
    },
  },
];
