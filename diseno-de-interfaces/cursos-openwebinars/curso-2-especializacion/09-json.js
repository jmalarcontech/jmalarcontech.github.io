// @ts-check
/**
 * @file Codekata · Errores y asincronía: JSON
 *
 * Convierte un repertorio (array de obras con titulo y duracion) a texto con JSON.stringify y vuelve a objeto con JSON.parse.
 * Comprueba que el resultado es una copia y no el mismo array.
 * @author Jesús Alarcón
 */

const repertorio = [
  { titulo: 'Gymnopédie n.º 1', duracion: 3.5 },
  { titulo: 'Clair de lune', duracion: 5 },
];

const texto = JSON.stringify(repertorio);
console.log(typeof texto, texto);

const copia = JSON.parse(texto);
console.log(copia[0].titulo);
console.log(copia === repertorio); // false: es una copia nueva, no el mismo array
