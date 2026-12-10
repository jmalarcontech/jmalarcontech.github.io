// @ts-check
/**
 * @file Codekata · Consideraciones sobre el rendimiento
 *
 * Crea 500 filas de una tabla de ensayos de dos formas: añadiéndolas una a una al DOM y con un DocumentFragment.
 * Mide las dos con console.time y apunta en un comentario cuál tarda menos y por qué (reflow).
 * @author Jesús Alarcón
 */

const FILAS = 500;

/**
 * @param {number} n Número del ensayo.
 * @returns {HTMLTableRowElement} Una fila de la tabla de ensayos.
 */
function crearFila(n) {
  const fila = document.createElement('tr');
  fila.innerHTML = `<td>Ensayo ${n}</td><td>${n % 2 === 0 ? 'Orquesta' : 'Coro'}</td>`;
  return fila;
}

// Una a una: cada append toca el DOM de la página
console.time('una a una');
const lenta = /** @type {HTMLElement} */ (document.querySelector('#lenta'));
for (let i = 1; i <= FILAS; i++) {
  lenta.append(crearFila(i));
}
console.timeEnd('una a una');

// Con DocumentFragment: se montan fuera y se añaden de una vez
console.time('fragment');
const fragmento = document.createDocumentFragment();
for (let i = 1; i <= FILAS; i++) {
  fragmento.append(crearFila(i));
}
document.querySelector('#rapida')?.append(fragmento);
console.timeEnd('fragment');
// El fragment suele tardar menos: la página solo se recoloca (reflow) una vez
