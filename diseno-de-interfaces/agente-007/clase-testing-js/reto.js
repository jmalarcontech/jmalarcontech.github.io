// 🎮 RETO FINAL: FizzBuzz
/**
 * FizzBuzz: Fizz para los múltiplos de 3, Buzz para los de 5 y FizzBuzz para los de los dos.
 * @param {number} n Número entero positivo.
 * @returns {string} 'Fizz', 'Buzz', 'FizzBuzz' o el propio número como texto.
 * @throws {Error} Si n no es un entero positivo.
 */
function fizzBuzz(n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new Error('El argumento debe ser un número entero positivo');
  }

  // Primero los múltiplos de 3 y 5 a la vez (es decir, de 15)
  if (n % 15 === 0) {
    return 'FizzBuzz';
  }
  if (n % 3 === 0) {
    return 'Fizz';
  }
  if (n % 5 === 0) {
    return 'Buzz';
  }
  return String(n);
}

module.exports = { fizzBuzz };
