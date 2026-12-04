import js from '@eslint/js';
import globals from 'globals';

// 🔧 ESLint 9 — Flat Config
// Ya no se usa .eslintrc, ahora es eslint.config.js con export default []
export default [
  // 📦 Configuración base recomendada por ESLint
  js.configs.recommended,

  // 🌍 Configuración global del proyecto
  {
    languageOptions: {
      ecmaVersion: 2025,
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
        ...globals.jest, // Para que ESLint entienda describe, test, expect
      },
    },
    rules: {
      // 🎨 Reglas de calidad de código
      // 💡 NOTA DE CLASE: verás warnings de 'no-unused-vars' en los archivos
      //    esqueleto (calculadora.js, reto.js, validador-email.js) porque los
      //    parámetros aún no se usan. Desaparecen solos al implementarlos. 😉
      'no-unused-vars': 'warn',           // Variables sin usar = warning
      'no-console': 'off',                // Permitimos console.log (es una clase)
      'eqeqeq': 'error',                  // Siempre usar === en vez de ==
      'no-var': 'error',                   // Usar let/const, nunca var
      'prefer-const': 'warn',             // Usar const cuando no se reasigna
      'no-throw-literal': 'error',        // Lanzar siempre new Error(), no strings
      'curly': 'warn',                     // Siempre usar llaves en if/else
      'no-empty': 'warn',                 // No dejar bloques vacíos
      'no-duplicate-imports': 'error',    // No importar lo mismo dos veces
    },
  },

  // ⚡ Archivos ESM (Vitest, configs) usan import/export → sourceType: module
  {
    files: ['**/*.esm.js', '**/*.vitest.test.js', 'vitest.config.js', 'eslint.config.js'],
    languageOptions: {
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
  },

  // 🚫 Ignorar archivos que no queremos lintear
  {
    ignores: [
      'node_modules/**',
      'coverage/**',    // Informe generado por Jest
      '*.solucion.js',  // Las soluciones del profesor no se lintean
    ],
  },
];
