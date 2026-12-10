// 🧮 Calculadora — Versión ESM (para Vitest)
// PASO 3: La misma calculadora pero con export/import

/**
 * Suma dos números.
 * @param {number} a Primer número.
 * @param {number} b Segundo número.
 * @returns {number} El resultado de a + b.
 */
export function suma(a, b) {
  return a + b;
}

/**
 * Resta dos números.
 * @param {number} a Primer número.
 * @param {number} b Segundo número.
 * @returns {number} El resultado de a - b.
 */
export function resta(a, b) {
  return a - b;
}

/**
 * Divide dos números.
 * @param {number} a Dividendo.
 * @param {number} b Divisor.
 * @returns {number} El resultado de a / b.
 * @throws {Error} Si b es 0, porque en JavaScript 10 / 0 no da error, da Infinity.
 */
export function divide(a, b) {
  if (b === 0) {
    throw new Error('No se puede dividir por cero');
  }
  return a / b;
}

/**
 * Multiplica dos números.
 * @param {number} a Primer número.
 * @param {number} b Segundo número.
 * @returns {number} El resultado de a * b.
 */
export function multiplica(a, b) {
  return a * b;
}
