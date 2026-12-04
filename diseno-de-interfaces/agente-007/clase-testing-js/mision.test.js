// ╔══════════════════════════════════════════════════════════════╗
// ║  🕵️  MISIÓN CLASIFICADA — NIVEL 007                         ║
// ║  Centro de Operaciones: AGENTE RESPUESTA RÁPIDA             ║
// ║  Código de agente: RespLAyLO                                ║
// ║  Código de misión: La20SLo10N                               ║
// ║                                                            ║
// ║  Ejecuta "npm test" y descifra qué hay que hacer.          ║
// ╚══════════════════════════════════════════════════════════════╝

const { enviarSOS } = require('./agente');

describe('🕵️ Misión Secreta: Operación Hola Mundo', () => {

  test('El agente se identifica al Centro de Operaciones 📡', () => {
    // El primer contacto: el agente lanza su señal de identificación
    const mensaje = enviarSOS();
    expect(mensaje).toContain('Hola Mundo');
  });

  test('El agente firma con su nombre en clave 🎫', () => {
    // Sin nombre, es un agente anónimo
    expect(enviarSOS()).toContain('Hola Mundo');
    // Con nombre en clave, se identifica
    expect(enviarSOS(undefined, 'RespLAyLO')).toContain('RespLAyLO');
  });

  test('Con el código de misión correcto, el SOS se envía ✅', () => {
    // Código de misión: La20SLo10N
    expect(enviarSOS('La20SLo10N')).toBe('SOS-enviada');
  });

  test('Con código de misión y agente correctos, misión cumplida ✅', () => {
    expect(enviarSOS('La20SLo10N', 'RespLAyLO')).toBe('SOS-enviada');
  });

  test('Código incorrecto: la transmisión se bloquea 🚫', () => {
    expect(enviarSOS('CodigoFalso')).toBe('SOS-bloqueada');
  });

  test('El Centro de Operaciones rechaza códigos vacíos 📵', () => {
    expect(enviarSOS('')).toBe('SOS-bloqueada');
  });

});
