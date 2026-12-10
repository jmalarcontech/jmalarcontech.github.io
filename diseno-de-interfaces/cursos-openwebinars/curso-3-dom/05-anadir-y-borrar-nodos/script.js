// @ts-check
/**
 * @file Codekata · Modificando mi página: añadir y eliminar nodos
 *
 * Con un input y un botón, añade obras al final de la lista con append y al principio con prepend.
 * Cada obra lleva un botón 'Quitar' que la borra con remove().
 * @author Jesús Alarcón
 */

const lista = /** @type {HTMLElement} */ (document.querySelector('#obras'));
const input = /** @type {HTMLInputElement} */ (document.querySelector('#titulo'));

/**
 * Crea un elemento de la lista con su botón para quitarlo.
 * @param {string} titulo Título de la obra.
 * @returns {HTMLLIElement} El elemento creado.
 */
function crearObra(titulo) {
  const li = document.createElement('li');
  li.textContent = titulo + ' ';
  const quitar = document.createElement('button');
  quitar.textContent = 'Quitar';
  quitar.addEventListener('click', () => li.remove());
  li.append(quitar);
  return li;
}

document.querySelector('#alFinal')?.addEventListener('click', () => {
  if (input.value.trim()) lista.append(crearObra(input.value.trim()));
  input.value = '';
});

document.querySelector('#alPrincipio')?.addEventListener('click', () => {
  if (input.value.trim()) lista.prepend(crearObra(input.value.trim()));
  input.value = '';
});
