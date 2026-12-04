// 🧮 Calculadora — Tests con Vitest (ESM)
// PASO 3: Migración de Jest a Vitest
// 👀 Fíjate en las diferencias:
//   - import en vez de require
//   - import { describe, test, expect } from 'vitest'
//   - ¡El resto es IGUAL!

import { describe, test, expect } from 'vitest';
import { suma, resta, divide, multiplica } from './calculadora.esm.js';

describe('🧮 Calculadora con Vitest (ESM)', () => {

  // ──────────────────────────────────────────────
  // 📦 BLOQUE 1: Suma
  // ──────────────────────────────────────────────
  describe('➕ Suma', () => {
    test('suma 2 + 3 = 5', () => {
      expect(suma(2, 3)).toBe(5);
    });

    test('suma números negativos: -1 + -2 = -3', () => {
      expect(suma(-1, -2)).toBe(-3);
    });

    test('suma con cero: 5 + 0 = 5', () => {
      expect(suma(5, 0)).toBe(5);
    });

    test('suma decimales: 0.1 + 0.2 ≈ 0.3', () => {
      expect(suma(0.1, 0.2)).toBeCloseTo(0.3);
    });
  });

  // ──────────────────────────────────────────────
  // 📦 BLOQUE 2: Resta
  // ──────────────────────────────────────────────
  describe('➖ Resta', () => {
    test('resta 5 - 3 = 2', () => {
      expect(resta(5, 3)).toBe(2);
    });

    test('resta con resultado negativo: 3 - 5 = -2', () => {
      expect(resta(3, 5)).toBe(-2);
    });
  });

  // ──────────────────────────────────────────────
  // 📦 BLOQUE 3: División
  // ──────────────────────────────────────────────
  describe('➗ División', () => {
    test('divide 10 / 2 = 5', () => {
      expect(divide(10, 2)).toBe(5);
    });

    test('divide 7 / 2 = 3.5', () => {
      expect(divide(7, 2)).toBe(3.5);
    });

    test('dividir por 0 lanza error 💥', () => {
      expect(() => divide(10, 0)).toThrow('No se puede dividir por cero');
    });
  });

  // ──────────────────────────────────────────────
  // 📦 BLOQUE 4: Multiplicación
  // ──────────────────────────────────────────────
  describe('✖️ Multiplicación', () => {
    test('multiplica 3 * 4 = 12', () => {
      expect(multiplica(3, 4)).toBe(12);
    });

    test('multiplica por cero: 5 * 0 = 0', () => {
      expect(multiplica(5, 0)).toBe(0);
    });

    test('multiplica negativos: -3 * -4 = 12', () => {
      expect(multiplica(-3, -4)).toBe(12);
    });
  });
});
