// @ts-check
/**
 * @file Codekata · Eventos: creando y lanzando eventos
 *
 * Crea un evento propio 'obraTerminada' con new CustomEvent que lleve el título en detail.
 * Escúchalo en el documento y lánzalo con dispatchEvent al pulsar un botón.
 * @author Jesús Alarcón
 */

document.addEventListener('obraTerminada', (evento) => {
  const { detail } = /** @type {CustomEvent<{ titulo: string }>} */ (evento);
  console.log(`Ha terminado: ${detail.titulo}`);
});

document.querySelector('#terminar')?.addEventListener('click', () => {
  const evento = new CustomEvent('obraTerminada', { detail: { titulo: 'Claro de luna' } });
  document.dispatchEvent(evento);
});
