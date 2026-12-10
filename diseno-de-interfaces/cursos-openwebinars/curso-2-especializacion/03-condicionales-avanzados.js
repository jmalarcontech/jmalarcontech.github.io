// @ts-check
/**
 * @file Codekata · Conceptos avanzados: condicionales avanzados
 *
 * Escribe claveDeInstrumento(instrumento) con un switch: violín y flauta → 'sol', violonchelo y fagot → 'fa', viola → 'do'.
 * Haz otra versión con un objeto como tabla de búsqueda en vez de switch.
 * @author Jesús Alarcón
 */

/**
 * @param {string} instrumento Nombre del instrumento.
 * @returns {string} La clave en la que se escribe.
 */
function claveDeInstrumento(instrumento) {
  switch (instrumento) {
    case 'violín':
    case 'flauta':
      return 'sol';
    case 'violonchelo':
    case 'fagot':
      return 'fa';
    case 'viola':
      return 'do';
    default:
      return 'desconocida';
  }
}

/** @type {Record<string, string>} */
const claves = { violín: 'sol', flauta: 'sol', violonchelo: 'fa', fagot: 'fa', viola: 'do' };

/**
 * La misma idea con un objeto como tabla de búsqueda.
 * @param {string} instrumento Nombre del instrumento.
 * @returns {string} La clave en la que se escribe.
 */
const claveConObjeto = (instrumento) => claves[instrumento] ?? 'desconocida';

console.log(claveDeInstrumento('viola'), claveConObjeto('fagot'), claveConObjeto('tuba'));
