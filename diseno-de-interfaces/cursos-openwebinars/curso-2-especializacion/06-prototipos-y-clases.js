// @ts-check
/**
 * @file Codekata · Prototipos y «Syntactic sugar: Clases»
 *
 * Crea una clase Instrumento con nombre y tocar() que devuelva un texto. Crea Piano que la extienda (extends)
 * y sobrescriba tocar(). Comprueba con Object.getPrototypeOf que por debajo sigue habiendo prototipos.
 * @author Jesús Alarcón
 */

class Instrumento {
  /** @param {string} nombre Nombre del instrumento. */
  constructor(nombre) {
    this.nombre = nombre;
  }

  /** @returns {string} Qué hace al tocarlo. */
  tocar() {
    return `${this.nombre} suena`;
  }
}

class Piano extends Instrumento {
  constructor() {
    super('piano');
  }

  /** @returns {string} Qué hace al tocarlo. */
  tocar() {
    return `${this.nombre} suena con 88 teclas`;
  }
}

const piano = new Piano();
console.log(piano.tocar());
// Por debajo siguen siendo prototipos
console.log(Object.getPrototypeOf(piano) === Piano.prototype); // true
console.log(Object.getPrototypeOf(Piano.prototype) === Instrumento.prototype); // true
