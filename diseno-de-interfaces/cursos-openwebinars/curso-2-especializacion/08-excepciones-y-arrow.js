// @ts-check
/**
 * @file Codekata · Errores y asincronía: excepciones y arrow functions
 *
 * Escribe con arrow function crearCompas(pulsos) que lance un Error si pulsos no es 2, 3 o 4.
 * Llámala dentro de un try...catch y muestra el mensaje del error.
 * @author Jesús Alarcón
 */

/**
 * @param {number} pulsos Pulsos del compás.
 * @returns {string} El compás, por ejemplo '3/4'.
 * @throws {Error} Si pulsos no es 2, 3 o 4.
 */
const crearCompas = (pulsos) => {
  if (![2, 3, 4].includes(pulsos)) {
    throw new Error(`Compás no válido: ${pulsos} pulsos`);
  }
  return `${pulsos}/4`;
};

try {
  console.log(crearCompas(3));
  console.log(crearCompas(7));
} catch (error) {
  console.log('Error:', error.message);
}
