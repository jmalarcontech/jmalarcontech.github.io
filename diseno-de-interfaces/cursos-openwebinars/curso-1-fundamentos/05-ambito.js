// @ts-check
/**
 * @file Codekata · Ámbitos y condicionales: ámbito de las variables
 *
 * Declara una variable dentro de un bloque if con let y otra con var. Intenta usarlas fuera del bloque
 * y apunta qué pasa con cada una.
 * @author Jesús Alarcón
 */

if (true) {
  var conVar = 'sol';
  let conLet = 'fa';
  console.log('Dentro:', conVar, conLet);
}

console.log('Fuera, var:', conVar); // 'sol': var no respeta el bloque, solo la función
try {
  // @ts-ignore: conLet no existe aquí, y eso es lo que quiero comprobar
  console.log(conLet);
} catch (error) {
  console.log('Fuera, let:', error.message); // conLet is not defined
}
