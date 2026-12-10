// @ts-check
/**
 * @file Codekata · Eventos: capturando eventos
 *
 * Pon un listener de click en la lista y otro en cada obra. Muestra por consola en qué orden saltan,
 * primero en la fase de burbuja y después con { capture: true }.
 * @author Jesús Alarcón
 */

const lista = document.querySelector('#obras');

// Burbuja (por defecto): primero la obra y luego la lista
lista?.addEventListener('click', () => console.log('Lista (burbuja)'));

// Captura: la lista se entera antes que la obra
lista?.addEventListener('click', () => console.log('Lista (captura)'), { capture: true });

document.querySelectorAll('#obras li').forEach((obra) => {
  obra.addEventListener('click', () => console.log('Obra:', obra.textContent));
});
// Al pulsar una obra sale: Lista (captura), Obra, Lista (burbuja)
