// 📧 Validador de Emails — TDD nivel medio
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
