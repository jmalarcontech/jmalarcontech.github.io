import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // 🔧 Configuración mínima de Vitest
    // Vitest detecta automáticamente archivos *.test.js
    // pero solo los que tengan .vitest.test.js en su nombre
    include: ['**/*.vitest.test.js'],

    // Reporter bonito en consola
    reporters: ['verbose'],
  },
});
