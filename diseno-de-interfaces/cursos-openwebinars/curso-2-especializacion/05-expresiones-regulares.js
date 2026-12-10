// @ts-check
/**
 * @file Codekata · Prototipos, clases, RegExp y tipos de argumentos: expresiones regulares
 *
 * Escribe esCifradoValido(acorde) que use una RegExp para aceptar cifrados como 'C', 'Am', 'F#m7' o 'Bb'
 * y rechazar 'H', 'cm' o 'C##'.
 * @author Jesús Alarcón
 */

/**
 * @param {string} acorde Cifrado americano del acorde.
 * @returns {boolean} true si el cifrado es válido.
 */
function esCifradoValido(acorde) {
  // Letra de la A a la G, una alteración opcional (# o b), m opcional y 7 opcional
  return /^[A-G][#b]?m?7?$/.test(acorde);
}

for (const acorde of ['C', 'Am', 'F#m7', 'Bb', 'H', 'cm', 'C##']) {
  console.log(acorde, esCifradoValido(acorde));
}
