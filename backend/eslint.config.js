// eslint.config.js
import eslintPluginTypeScript from "@typescript-eslint/eslint-plugin";
import tsEslint from "typescript-eslint";

export default [
  ...tsEslint.configs.recommended,
  {
    files: ["src/**/*.ts"],
    plugins: {
      "@typescript-eslint": eslintPluginTypeScript,
    },
    languageOptions: {
      parser: tsEslint.parser,
      parserOptions: {
        project: "./tsconfig.json",
        ecmaVersion: 2020,
        sourceType: "module",
      },
    },
    rules: {
      indent: ["error", 2],
      quotes: "off",
      "no-console": "warn",
      console: ["error", { allow: ["warn", "error"] }],
    },
    ignores: ["dist/**/*"],
  },
];
