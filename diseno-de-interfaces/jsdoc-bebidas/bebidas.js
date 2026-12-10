// @ts-check

/**
 * Módulo de bebidas: la misma idea que mi API REST de bebidas (Práctica 2.1),
 * pero sin servidor ni base de datos. Las bebidas se guardan en memoria,
 * en un array, y se pierden al recargar la página.
 *
 * Cada función equivale a una ruta de la API:
 * - listarBebidas() es GET /drinks
 * - obtenerBebida(id) es GET /drinks/id
 * - anadirBebida(bebida) es POST /drinks
 * - borrarBebida(id) es DELETE /drinks/id
 *
 * @module bebidas
 */

/**
 * Una bebida guardada.
 *
 * @typedef {Object} Bebida
 * @property {number} id Número único que pone el módulo al añadirla (como la base de datos).
 * @property {string} nombre Nombre de la bebida. No puede haber dos con el mismo nombre.
 * @property {number} precio Precio en euros. Puede ser 0, pero no negativo.
 */

/**
 * Los datos que hay que pasar para añadir una bebida: todo menos el id.
 *
 * @typedef {Object} DatosBebida
 * @property {string} nombre Nombre de la bebida.
 * @property {number} precio Precio en euros.
 */

/**
 * Aquí se guardan las bebidas. Empieza con dos para poder probar.
 *
 * @type {Bebida[]}
 */
const bebidas = [
  { id: 1, nombre: "Cola", precio: 1.5 },
  { id: 2, nombre: "Zumo de naranja", precio: 2 },
];

/**
 * El id que le toca a la próxima bebida. Solo sube, nunca baja,
 * así que un id borrado no se vuelve a usar.
 */
let siguienteId = 3;

/**
 * Busca la posición de una bebida en el array.
 * Si no la encuentra, lanza el mismo error que el 404 de la API.
 *
 * @param {number} id El id de la bebida.
 * @returns {number} La posición de la bebida en el array.
 * @throws {Error} Si no hay ninguna bebida con ese id.
 * @private
 */
function buscarPosicion(id) {
  const posicion = bebidas.findIndex((bebida) => bebida.id === id);
  if (posicion === -1) {
    throw new Error(`No existe ninguna bebida con el id ${id}`);
  }
  return posicion;
}

/**
 * Devuelve todas las bebidas (como GET /drinks).
 *
 * Devuelve copias, así que cambiar lo que devuelve no cambia las bebidas guardadas.
 *
 * @returns {Bebida[]} Todas las bebidas, en el orden en que se añadieron.
 * @throws Nunca lanza errores: si no hay bebidas, devuelve un array vacío.
 * @example
 * listarBebidas();
 * // [{ id: 1, nombre: "Cola", precio: 1.5 }, { id: 2, nombre: "Zumo de naranja", precio: 2 }]
 */
export function listarBebidas() {
  return bebidas.map((bebida) => ({ ...bebida }));
}

/**
 * Devuelve una bebida por su id (como GET /drinks/id).
 *
 * @param {number} id El id de la bebida.
 * @returns {Bebida} Una copia de la bebida.
 * @throws {Error} Si no hay ninguna bebida con ese id (en la API era un 404).
 * @example
 * obtenerBebida(1);
 * // { id: 1, nombre: "Cola", precio: 1.5 }
 *
 * obtenerBebida(99);
 * // Error: No existe ninguna bebida con el id 99
 */
export function obtenerBebida(id) {
  const posicion = buscarPosicion(id);
  return { ...bebidas[posicion] };
}

/**
 * Añade una bebida nueva (como POST /drinks) y devuelve el id que le ha tocado.
 *
 * Antes de guardarla comprueba los datos: el nombre no puede estar vacío
 * ni repetido, y el precio tiene que ser un número que no sea negativo.
 *
 * @param {DatosBebida} bebida El nombre y el precio de la bebida.
 * @returns {number} El id de la bebida nueva (la API devolvía { id }).
 * @throws {Error} Si el nombre está vacío o ya existe una bebida con ese nombre.
 * @throws {Error} Si el precio no es un número o es negativo.
 * @example
 * anadirBebida({ nombre: "Agua", precio: 1 });
 * // 3
 *
 * anadirBebida({ nombre: "Cola", precio: 1.5 });
 * // Error: Ya existe una bebida que se llama Cola
 */
export function anadirBebida(bebida) {
  // Quitamos los espacios del principio y del final del nombre
  const nombre = typeof bebida.nombre === "string" ? bebida.nombre.trim() : "";
  if (nombre === "") {
    throw new Error("El nombre no puede estar vacío");
  }

  // En la base de datos el nombre era unique: aquí lo comprobamos a mano,
  // sin distinguir mayúsculas de minúsculas
  const repetida = bebidas.some(
    (guardada) => guardada.nombre.toLowerCase() === nombre.toLowerCase()
  );
  if (repetida) {
    throw new Error(`Ya existe una bebida que se llama ${nombre}`);
  }

  if (typeof bebida.precio !== "number" || Number.isNaN(bebida.precio)) {
    throw new Error("El precio tiene que ser un número");
  }
  if (bebida.precio < 0) {
    throw new Error("El precio no puede ser negativo");
  }

  const nueva = { id: siguienteId, nombre, precio: bebida.precio };
  bebidas.push(nueva);
  siguienteId++;
  return nueva.id;
}

/**
 * Borra una bebida por su id (como DELETE /drinks/id) y la devuelve.
 *
 * @param {number} id El id de la bebida que hay que borrar.
 * @returns {Bebida} La bebida borrada, por si hace falta enseñarla o deshacer.
 * @throws {Error} Si no hay ninguna bebida con ese id (en la API era un 404).
 * @example
 * borrarBebida(2);
 * // { id: 2, nombre: "Zumo de naranja", precio: 2 }
 *
 * borrarBebida(2);
 * // Error: No existe ninguna bebida con el id 2
 */
export function borrarBebida(id) {
  const posicion = buscarPosicion(id);
  // splice quita la bebida del array y la devuelve dentro de otro array
  const [borrada] = bebidas.splice(posicion, 1);
  return borrada;
}
