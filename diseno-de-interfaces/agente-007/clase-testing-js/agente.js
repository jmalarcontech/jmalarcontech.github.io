// 🕵️ Aquí nacerá el AGENTE RESPUESTA RÁPIDA
// Código de misión: La20SLo10N · Código de agente: RespLAyLO
// Respuesta válida: 'SOS-enviada' · Respuesta inválida: 'SOS-bloqueada'
function enviarSOS(codigo, nombreClave = 'agente anónimo') {
  // Sin código: el agente solo se identifica
  if (codigo === undefined) {
    return `Hola Mundo, soy ${nombreClave}`;
  }

  // Con el código correcto: se envía el SOS
  if (codigo === 'La20SLo10N') {
    return 'SOS-enviada';
  }

  // Cualquier otro código (también el vacío ''): se bloquea
  return 'SOS-bloqueada';
}
module.exports = { enviarSOS };
