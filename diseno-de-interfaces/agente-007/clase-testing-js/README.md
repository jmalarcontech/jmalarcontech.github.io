# 🕵️ clase-testing-js — Testing JavaScript: Misión 007

Proyecto para la clase de **Testing en JavaScript** del módulo
**Desarrollo Web en Entorno Cliente (2º DAW)**.

> **Herramientas:** Jest · Vitest · ESLint
> **Metodología:** TDD (Test-Driven Development)

---

## 🚀 Puesta en marcha

```bash
npm install
npm test          # 🃏 Jest
npm run test:vitest   # ⚡ Vitest
npm run lint      # 🔍 ESLint
```

---

## 📋 Expediente de la misión

| Elemento | Valor |
|---|---|
| Centro de Operaciones | *Agente Respuesta Rápida* |
| Código de agente | `RespLAyLO` |
| Código de misión | `La20SLo10N` |
| Respuesta válida | `'SOS-enviada'` |
| Respuesta bloqueada | `'SOS-bloqueada'` |

---

## 📂 Estructura del proyecto

| Archivo | Estado | Qué es |
|---|---|---|
| `mision.test.js` | ✅ Tests escritos | 🕵️ **La sorpresa**: 6 tests que fallan |
| `agente.js` | 🔴 Por implementar | Tu primera misión TDD |
| `agente.solucion.js` | 👨‍🏫 Solo profesor | Solución de la sorpresa |
| `calculadora.test.js` | ✅ Tests escritos | 🧮 Práctica guiada con Jest |
| `calculadora.js` | 🔴 Por implementar | Implementa suma, resta, divide, multiplica |
| `calculadora.solucion.js` | 👨‍🏫 Solo profesor | Solución |
| `calculadora.esm.js` | ✅ Ya implementada | Versión ESM para Vitest |
| `calculadora.vitest.test.js` | ✅ Tests escritos | ⚡ Comparativa Jest vs Vitest |
| `validador-email.test.js` | ✅ Tests escritos | 📧 Nivel medio: regex + edge cases |
| `validador-email.js` | 🔴 Por implementar | Implementa `validarEmail()` |
| `reto.test.js` | ✅ Tests escritos | 🏆 **Reto final**: FizzBuzz TDD |
| `reto.js` | 🔴 Por implementar | Implementa `fizzBuzz()` |
| `eslint.config.js` | ✅ Configurado | 🔍 ESLint 9 flat config |
| `vitest.config.js` | ✅ Configurado | ⚙️ Config mínima de Vitest |

---

## 🎯 El recorrido de la clase

### 0️⃣ La sorpresa (0–15 min)
El profesor ejecuta `npm test` **sin explicar nada**. Aparecen 6 tests en rojo
preguntando por el *Centro de Operaciones*. Los alumnos abren `agente.js`,
implementan `enviarSOS()` y ven el verde por primera vez.

👉 **Acaban de hacer TDD sin saberlo.**

### 1️⃣ Fundamentos (15–35 min)
Qué es un test unitario, la pirámide de tests, el ciclo
**Red → Green → Refactor** y la anatomía `describe` / `test` / `expect`.

### 2️⃣ Calculadora con Jest (35–55 min)
Práctica guiada: por cada función, **primero el test**, luego el código.
Aprenden `toBe`, `toBeCloseTo` y `toThrow` (división por cero).

### 3️⃣ Vitest (60–75 min)
La misma calculadora en versión ESM. La API es idéntica; solo cambia
el `import`. Comparamos velocidad y modo watch.

### 4️⃣ ESLint (75–85 min)
El linter como red de seguridad de *calidad* (no de comportamiento).
ESLint 9 flat config + integración con VS Code.

### 5️⃣ Nivel medio (85–100 min)
Patrón **AAA**, `beforeEach`, `test.each`, mocks (`jest.fn()`) y cobertura.

### 6️⃣ Reto final (100–115 min)
🏆 **FizzBuzz TDD**: los tests ya están escritos, hay que hacerlos pasar.
19 tests, incluidos los casos límite.

---

## 🏆 El reto final

```javascript
fizzBuzz(1)    // → "1"
fizzBuzz(3)    // → "Fizz"
fizzBuzz(5)    // → "Buzz"
fizzBuzz(15)   // → "FizzBuzz"
fizzBuzz(0)    // → ❌ throw Error
```

💡 **Pista:** comprueba el caso `FizzBuzz` **antes** que `Fizz` y `Buzz`.

---

## ✅ Verificación

| Suite | Tests | Estado |
|---|---|---|
| `npx jest` (sin implementar) | 70 | 🔴 70 fallan — **correcto** |
| `npx jest` (con soluciones) | 70 | 🟢 70 pasan |
| `npx vitest run` | 12 | 🟢 12 pasan |
| `npx eslint .` | — | ✅ 0 errores |

Las soluciones están en los archivos `*.solucion.js` para que el profesor
pueda desbloquear la clase en cualquier momento.

---

## 🛠️ Problemas frecuentes

| Problema | Solución |
|---|---|
| `Cannot find module './agente'` | Falta crear `agente.js` o el `module.exports` |
| `enviarSOS is not a function` | Olvidaste `module.exports = { enviarSOS }` |
| `expect is not defined` | Falta `...globals.jest` en `eslint.config.js` |
| `'import' may appear only with sourceType: module` | El archivo debe estar en la lista ESM de `eslint.config.js` |
| Vitest no encuentra tests | Deben llamarse `*.vitest.test.js` (ver `vitest.config.js`) |
| `0.1 + 0.2 !== 0.3` | Usa `toBeCloseTo(0.3)` — es un clásico de coma flotante |

---

## 📚 Recursos

- [Jest](https://jestjs.io/docs/getting-started)
- [Vitest](https://vitest.dev/guide/)
- [ESLint](https://eslint.org/docs/latest/)
- [Testing Library](https://testing-library.com/)

---

**Presentación de la clase:** `../presentacion-testing-js.html`
**Guía del profesor:** `../guia-profesor-testing-js.md`
