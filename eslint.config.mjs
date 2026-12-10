import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Build output written by the Vercel CLI. Linting it buries real findings
    // under thousands of generated-code warnings.
    ".vercel/**",
    // Prebuilt browser runtime shipped with the static landing-page export.
    // These vendored/minified files are copied byte-for-byte and are not
    // application source maintained in this repository.
    "public/_ds_bundle.js",
    "public/assets/dc-runtime.js",
    "public/assets/ds-base.js",
    "public/assets/lucide.min.js",
    "public/assets/react.production.min.js",
    "public/assets/react-dom.production.min.js",
  ]),
]);

export default eslintConfig;
