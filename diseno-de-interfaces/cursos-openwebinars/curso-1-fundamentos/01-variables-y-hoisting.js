// @ts-check
/**
 * @file Codekata · Conceptos iniciales: var, let, const y hoisting
 *
 * Declara el título de una obra con const, el tempo con let y súbelo de 90 a 120.
 * Después usa una variable con var antes de declararla y otra con let, y apunta en un comentario qué sale en cada caso y por qué.
 * @author Jesús Alarcón
 */

const titulo = 'Claro de luna';
let tempo = 90;
tempo = 120; // con let se puede reasignar; con const daría TypeError
console.log(titulo, tempo);

// var: la declaración sube (hoisting), pero el valor no
console.log(compositor); // undefined
var compositor = 'Debussy';

// let: también sube, pero está en la zona muerta hasta su línea
try {
  console.log(instrumento); // ReferenceError
} catch (error) {
  console.log('Con let:', error.message);
}
let instrumento = 'piano';
console.log(compositor, instrumento);
