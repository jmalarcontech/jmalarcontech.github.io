// 🧮 Calculadora — Versión ESM (para Vitest)
// PASO 3: La misma calculadora pero con export/import

/**
 * Suma dos números
 */
export function suma(a, b) {
  return a + b;
}

/**
 * Resta dos números
 */
export function resta(a, b) {
  return a - b;
}

/**
 * Divide dos números
 * @throws {Error} Si el divisor es 0
 */
export function divide(a, b) {
  if (b === 0) {
    throw new Error('No se puede dividir por cero');
  }
  return a / b;
}

/**
 * Multiplica dos números
 */
export function multiplica(a, b) {
  return a * b;
}
