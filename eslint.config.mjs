import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  // 1. Ignorar carpetas de compilación, dependencias y artefactos
  globalIgnores([".next/*", "node_modules/*", "dist/*", "out/*", "build/*"]),

  // 2. Configuraciones flat oficiales de Next.js (Core Web Vitals + TypeScript)
  ...nextVitals,
  ...nextTs,

  // 3. Reglas del proyecto
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
    rules: {
      // === 🛠️ REGLAS DE TYPESCRIPT ===
      "@typescript-eslint/no-unused-vars": ["warn", {
        argsIgnorePattern: "^_",
        varsIgnorePattern: "^_"
      }],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/consistent-type-imports": ["error", {
        prefer: "type-imports"
      }],

      // === ⚛️ REGLAS DE REACT ===
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
      "react/self-closing-comp": "error",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // === 🚀 REGLAS DE NEXT.JS & CALIDAD ===
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "prefer-const": "error",
      "no-debugger": "error",
    },
  },

  // 4. Scripts de build en CommonJS (usan require y console)
  {
    files: ["scripts/**/*.js"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
      "no-console": "off",
    },
  },
]);
