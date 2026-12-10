// @ts-check
/**
 * @file Codekata · Ámbitos y condicionales: if-else, == y ===
 *
 * Escribe tipoDeTempo(bpm) que devuelva 'lento' (menos de 76), 'moderado' (76 a 119) o 'rápido' (120 o más).
 * Luego compara 120 == '120' y 120 === '120' y explica la diferencia en un comentario.
 * @author Jesús Alarcón
 */

/**
 * @param {number} bpm Pulsos por minuto.
 * @returns {string} 'lento', 'moderado' o 'rápido'.
 */
function tipoDeTempo(bpm) {
  if (bpm < 76) {
    return 'lento';
  } else if (bpm < 120) {
    return 'moderado';
  } else {
    return 'rápido';
  }
}

console.log(tipoDeTempo(60), tipoDeTempo(96), tipoDeTempo(140));

// == compara solo el valor (convierte el texto a número); === también el tipo
// @ts-ignore: la comparación entre tipos distintos es justo lo que quiero ver
console.log(120 == '120'); // true
// @ts-ignore
console.log(120 === '120'); // false
