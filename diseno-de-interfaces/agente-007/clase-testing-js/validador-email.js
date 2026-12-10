// 📧 Validador de Emails — TDD nivel medio
/**
 * Comprueba si un email tiene un formato válido.
 * @param {string} email Email que se quiere validar.
 * @returns {boolean} true si el formato es válido y false si no.
 * @throws {Error} Si el email está vacío, es null o no es un string.
 */
function validarEmail(email) {
  // Sin argumento (undefined) o null
  if (email === undefined || email === null) {
    throw new Error('El email no puede estar vacío');
  }

  if (typeof email !== 'string') {
    throw new Error('El email debe ser un string');
  }

  // Quitamos los espacios del principio y del final
  const limpio = email.trim();
  if (limpio === '') {
    throw new Error('El email no puede estar vacío');
  }

  // usuario + @ + dominio + al menos un ".algo" (sin espacios ni más @)
  const formato = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
  return formato.test(limpio);
}

module.exports = { validarEmail };
