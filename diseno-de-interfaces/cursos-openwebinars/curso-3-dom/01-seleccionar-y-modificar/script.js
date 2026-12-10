// @ts-check
/**
 * @file Codekata · Seleccionando elementos y modificando propiedades y estilos
 *
 * En index.html hay una lista de obras. Selecciona la primera con querySelector, cambia su texto con textContent
 * y ponle color y negrita con element.style. Después selecciona todas con querySelectorAll y numéralas.
 * @author Jesús Alarcón
 */

const primera = /** @type {HTMLElement} */ (document.querySelector('#obras li'));
primera.textContent = 'Claro de luna (Debussy)';
primera.style.color = 'darkred';
primera.style.fontWeight = 'bold';

const todas = document.querySelectorAll('#obras li');
todas.forEach((obra, i) => {
  obra.textContent = `${i + 1}. ${obra.textContent}`;
});
