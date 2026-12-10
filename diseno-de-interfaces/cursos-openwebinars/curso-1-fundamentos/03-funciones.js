// @ts-check
/**
 * @file Codekata · Funciones: declaración, expresión y hoisting
 *
 * Escribe duracionEnSegundos(compases, tempo) que devuelva cuánto dura un fragmento en 4/4
 * (cada compás son 4 pulsos; un pulso dura 60 / tempo segundos). Hazla primero como función declarada
 * y después como expresión de función, y comprueba cuál se puede llamar antes de escribirla.
 * @author Jesús Alarcón
 */

// La declarada se puede llamar antes de escribirla (hoisting de funciones)
console.log(duracionEnSegundos(8, 120)); // 16

/**
 * Duración de un fragmento en 4/4 (función declarada).
 * @param {number} compases Número de compases en 4/4.
 * @param {number} tempo Pulsos por minuto.
 * @returns {number} Duración en segundos.
 */
function duracionEnSegundos(compases, tempo) {
  return compases * 4 * (60 / tempo);
}

// La expresión de función no: antes de esta línea, duracionExpresion no existe
/**
 * Lo mismo, como expresión de función.
 * @param {number} compases Número de compases en 4/4.
 * @param {number} tempo Pulsos por minuto.
 * @returns {number} Duración en segundos.
 */
const duracionExpresion = function (compases, tempo) {
  return compases * 4 * (60 / tempo);
};
console.log(duracionExpresion(16, 60)); // 64
