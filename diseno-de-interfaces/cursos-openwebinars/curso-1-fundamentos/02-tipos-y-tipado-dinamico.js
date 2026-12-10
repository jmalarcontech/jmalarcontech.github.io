// @ts-check
/**
 * @file Codekata · Conceptos iniciales: tipos de datos y tipado dinámico
 *
 * Crea una variable compases = '8' (texto). Muestra con typeof su tipo, súmale 4 y multiplícala por 2.
 * Explica en un comentario por qué la suma y la multiplicación dan resultados distintos.
 * @author Jesús Alarcón
 */

let compases = '8';
console.log(typeof compases); // string

console.log(compases + 4); // '84': con + y un texto, JavaScript concatena
console.log(compases * 2); // 16: con * convierte el texto a número

compases = Number(compases); // ahora es number: el tipo cambia sobre la marcha
console.log(typeof compases, compases + 4); // number 12
