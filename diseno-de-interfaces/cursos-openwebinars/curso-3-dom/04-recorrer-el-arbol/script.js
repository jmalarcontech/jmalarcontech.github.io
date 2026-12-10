// @ts-check
/**
 * @file Codekata · Recorriendo el árbol
 *
 * Partiendo de la segunda obra de la lista, llega a su padre, a su hermano anterior y al siguiente
 * con parentElement, previousElementSibling y nextElementSibling, sin usar más selectores.
 * @author Jesús Alarcón
 */

const segunda = /** @type {HTMLElement} */ (document.querySelector('#obras li:nth-child(2)'));

console.log('Padre:', segunda.parentElement?.id); // obras
console.log('Anterior:', segunda.previousElementSibling?.textContent);
console.log('Siguiente:', segunda.nextElementSibling?.textContent);
