// 🎮 RETO FINAL: FizzBuzz con TDD
// PASO 6: Los tests están escritos, ¡haz que pasen!

const { fizzBuzz } = require('./reto');

describe('🎮 Reto Final: FizzBuzz', () => {

  // ──────────────────────────────────────────────
  // 📜 REGLAS DE FIZZBUZZ:
  // - Si el número es divisible por 3 → "Fizz"
  // - Si el número es divisible por 5 → "Buzz"
  // - Si el número es divisible por 3 Y 5 → "FizzBuzz"
  // - Si no es divisible por ninguno → devuelve el número como string
  // ──────────────────────────────────────────────

  describe('🔢 Números normales', () => {
    test('devuelve "1" para 1', () => {
      expect(fizzBuzz(1)).toBe('1');
    });

    test('devuelve "2" para 2', () => {
      expect(fizzBuzz(2)).toBe('2');
    });

    test('devuelve "4" para 4', () => {
      expect(fizzBuzz(4)).toBe('4');
    });
  });

  describe('✨ Fizz (múltiplos de 3)', () => {
    test('devuelve "Fizz" para 3', () => {
      expect(fizzBuzz(3)).toBe('Fizz');
    });

    test('devuelve "Fizz" para 6', () => {
      expect(fizzBuzz(6)).toBe('Fizz');
    });

    test('devuelve "Fizz" para 9', () => {
      expect(fizzBuzz(9)).toBe('Fizz');
    });
  });

  describe('🐝 Buzz (múltiplos de 5)', () => {
    test('devuelve "Buzz" para 5', () => {
      expect(fizzBuzz(5)).toBe('Buzz');
    });

    test('devuelve "Buzz" para 10', () => {
      expect(fizzBuzz(10)).toBe('Buzz');
    });

    test('devuelve "Buzz" para 20', () => {
      expect(fizzBuzz(20)).toBe('Buzz');
    });
  });

  describe('🎉 FizzBuzz (múltiplos de 3 Y 5)', () => {
    test('devuelve "FizzBuzz" para 15', () => {
      expect(fizzBuzz(15)).toBe('FizzBuzz');
    });

    test('devuelve "FizzBuzz" para 30', () => {
      expect(fizzBuzz(30)).toBe('FizzBuzz');
    });

    test('devuelve "FizzBuzz" para 45', () => {
      expect(fizzBuzz(45)).toBe('FizzBuzz');
    });
  });

  describe('💥 Edge cases', () => {
    test('lanza error si no es un número', () => {
      expect(() => fizzBuzz('hola')).toThrow('El argumento debe ser un número entero positivo');
    });

    test('lanza error si es negativo', () => {
      expect(() => fizzBuzz(-1)).toThrow('El argumento debe ser un número entero positivo');
    });

    test('lanza error si es cero', () => {
      expect(() => fizzBuzz(0)).toThrow('El argumento debe ser un número entero positivo');
    });

    test('lanza error si es decimal', () => {
      expect(() => fizzBuzz(3.5)).toThrow('El argumento debe ser un número entero positivo');
    });
  });

  // ──────────────────────────────────────────────
  // 🏆 BONUS: Secuencia completa del 1 al 20
  // ──────────────────────────────────────────────
  describe('🏆 BONUS: Secuencia 1-20', () => {
    const secuenciaEsperada = [
      '1', '2', 'Fizz', '4', 'Buzz',
      'Fizz', '7', '8', 'Fizz', 'Buzz',
      '11', 'Fizz', '13', '14', 'FizzBuzz',
      '16', '17', 'Fizz', '19', 'Buzz',
    ];

    test.each(
      secuenciaEsperada.map((esperado, i) => [i + 1, esperado])
    )('fizzBuzz(%i) = "%s"', (numero, esperado) => {
      expect(fizzBuzz(numero)).toBe(esperado);
    });
  });
});
