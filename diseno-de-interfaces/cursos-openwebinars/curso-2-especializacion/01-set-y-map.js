// @ts-check
/**
 * @file Codekata · Tipos de datos no primitivos: Set y Map
 *
 * Con un Set, quita las notas repetidas de ['do','re','mi','do','sol','re'].
 * Con un Map, guarda cada instrumento con su familia (violín → cuerda, flauta → viento) y recórrelo con for...of.
 * @author Jesús Alarcón
 */

const notas = ['do', 're', 'mi', 'do', 'sol', 're'];
const sinRepetir = new Set(notas);
console.log([...sinRepetir]); // ['do', 're', 'mi', 'sol']

const familias = new Map();
familias.set('violín', 'cuerda');
familias.set('flauta', 'viento');
familias.set('timbal', 'percusión');

for (const [instrumento, familia] of familias) {
  console.log(`${instrumento} → ${familia}`);
}
