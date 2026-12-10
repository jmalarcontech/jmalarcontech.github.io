// @ts-check
/**
 * @file Codekata · La Web: etiqueta script, interfaces del DOM y eventos
 *
 * En index.html hay un botón y un párrafo. Enlaza este script desde el HTML y haz que, al pulsar el botón,
 * el párrafo cambie a 'Afinado en La 440 Hz'. Usa document.querySelector y addEventListener.
 * @author Jesús Alarcón
 */

const estado = document.querySelector('#estado');
const boton = document.querySelector('#afinar');

boton?.addEventListener('click', () => {
  if (estado) {
    estado.textContent = 'Afinado en La 440 Hz';
  }
});
