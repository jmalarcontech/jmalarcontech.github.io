// @ts-check
/**
 * @file Codekata · Iteradores: bucles y generadores
 *
 * Escribe un generador escala(notaInicial) que vaya devolviendo con yield las 7 notas de la escala desde esa nota
 * (do, re, mi, fa, sol, la, si, y vuelta a empezar). Recórrelo con for...of.
 * @author Jesús Alarcón
 */

const NOTAS = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'];

/**
 * Devuelve las 7 notas de la escala empezando por notaInicial.
 * @param {string} notaInicial Nota por la que empieza.
 * @yields {string} Cada nota de la escala.
 */
function* escala(notaInicial) {
  const inicio = NOTAS.indexOf(notaInicial);
  for (let i = 0; i < NOTAS.length; i++) {
    yield NOTAS[(inicio + i) % NOTAS.length];
  }
}

for (const nota of escala('sol')) {
  console.log(nota); // sol, la, si, do, re, mi, fa
}
