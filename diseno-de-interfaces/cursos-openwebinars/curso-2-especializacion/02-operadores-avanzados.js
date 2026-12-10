// @ts-check
/**
 * @file Codekata · Conceptos avanzados: operadores avanzados
 *
 * Dado un objeto obra = { titulo: 'Nocturno', autor: { nombre: 'Chopin' } }, usa ?. para leer obra.autor.nacimiento
 * sin que falle, ?? para poner 'desconocido' si no está, y la desestructuración para sacar titulo y autor.
 * @author Jesús Alarcón
 */

/** @type {{ titulo: string, autor: { nombre: string, nacimiento?: number } }} */
const obra = { titulo: 'Nocturno', autor: { nombre: 'Chopin' } };

const nacimiento = obra.autor?.nacimiento ?? 'desconocido';
console.log(nacimiento); // 'desconocido', sin error

const { titulo, autor } = obra;
console.log(titulo, autor.nombre);
