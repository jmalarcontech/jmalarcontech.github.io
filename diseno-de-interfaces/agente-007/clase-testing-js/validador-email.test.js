// 📧 TESTS del Validador de Emails — TDD nivel medio
// PASO 5: Tests completos, los alumnos implementan validarEmail()

const { validarEmail } = require('./validador-email');

describe('📧 Validador de Emails', () => {

  // ──────────────────────────────────────────────
  // ✅ Emails válidos
  // ──────────────────────────────────────────────
  describe('✅ Emails válidos', () => {
    test.each([
      ['usuario@ejemplo.com'],
      ['nombre.apellido@empresa.es'],
      ['user123@mail.co.uk'],
      ['mi-email@dominio.org'],
      ['user+tag@gmail.com'],
    ])('"%s" es un email válido', (email) => {
      expect(validarEmail(email)).toBe(true);
    });
  });

  // ──────────────────────────────────────────────
  // ❌ Emails inválidos
  // ──────────────────────────────────────────────
  describe('❌ Emails inválidos', () => {
    test.each([
      ['sin-arroba.com'],
      ['@sin-usuario.com'],
      ['usuario@'],
      ['usuario@.com'],
      ['usuario@dominio'],
    ])('"%s" es un email inválido', (email) => {
      expect(validarEmail(email)).toBe(false);
    });
  });

  // ──────────────────────────────────────────────
  // 💥 Casos extremos (edge cases)
  // ──────────────────────────────────────────────
  describe('💥 Edge cases', () => {
    let consola;

    beforeEach(() => {
      // Silenciamos console.warn durante los tests
      consola = jest.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(() => {
      consola.mockRestore();
    });

    test('lanza error si el email está vacío', () => {
      expect(() => validarEmail('')).toThrow('El email no puede estar vacío');
    });

    test('lanza error si no se pasa argumento', () => {
      expect(() => validarEmail()).toThrow('El email no puede estar vacío');
    });

    test('lanza error si el email no es string', () => {
      expect(() => validarEmail(123)).toThrow('El email debe ser un string');
    });

    test('elimina espacios al inicio y final', () => {
      expect(validarEmail('  user@mail.com  ')).toBe(true);
    });

    test('el email con espacios intermedios es inválido', () => {
      expect(validarEmail('user @mail.com')).toBe(false);
    });

    test('el resultado es siempre booleano (truthy/falsy check)', () => {
      const resultado = validarEmail('test@test.com');
      expect(resultado).toBeTruthy();
      expect(typeof resultado).toBe('boolean');

      const resultadoMalo = validarEmail('no-valido');
      expect(resultadoMalo).toBeFalsy();
      expect(typeof resultadoMalo).toBe('boolean');
    });
  });
});
