// @ts-check
/**
 * @file Codekata · Argumentos por referencia y valor
 *
 * Escribe transponer(tempo) que sume 10 a un número y transponerObra(obra) que sume 10 a obra.tempo.
 * Llama a las dos y comprueba fuera cuál ha cambiado el valor original y por qué.
 * @author Jesús Alarcón
 */

/**
 * @param {number} tempo Tempo original.
 * @returns {number} El tempo más 10.
 */
function transponer(tempo) {
  tempo = tempo + 10; // cambia la copia, no el original
  return tempo;
}

/**
 * @param {{ tempo: number }} obra Obra con su tempo.
 */
function transponerObra(obra) {
  obra.tempo = obra.tempo + 10; // cambia el mismo objeto que hay fuera
}

let tempo = 100;
transponer(tempo);
console.log(tempo); // 100: los primitivos se pasan por valor

const obra = { tempo: 100 };
transponerObra(obra);
console.log(obra.tempo); // 110: los objetos se pasan por referencia
