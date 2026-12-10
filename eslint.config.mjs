import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      // OpenNext build output and wrangler local state — regenerated artifacts,
      // never lint (flat hoisted node_modules layout makes a stray sweep costly).
      ".open-next/**",
      ".wrangler/**",
      // Authoritative source crawl — read-only reference material, never lint.
      "exisitng website data/**",
    ],
  },
];

export default eslintConfig;
