// @ts-check
/**
 * @file Codekata · Errores y asincronía: promesas y async/await
 *
 * Escribe esperar(ms) que devuelva una promesa que se resuelve pasado ese tiempo. Con async/await,
 * haz una cuenta atrás '3, 2, 1, ¡suena!' con un segundo entre cada número.
 * @author Jesús Alarcón
 */

/**
 * @param {number} ms Milisegundos que hay que esperar.
 * @returns {Promise<void>} Promesa que se resuelve pasado ese tiempo.
 */
function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function cuentaAtras() {
  for (let i = 3; i > 0; i--) {
    console.log(i);
    await esperar(1000);
  }
  console.log('¡Suena!');
}

cuentaAtras();
