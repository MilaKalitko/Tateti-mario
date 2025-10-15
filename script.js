const celdas = document.querySelectorAll('[data-celda]');
const tablero = document.getElementById('tablero');
const indicadorJugadorO = document.querySelector('.jugador-o');
const indicadorJugadorX = document.querySelector('.jugador-x');
const elementoMensajeGanador = document.getElementById('mensajeGanador');
const elementoTextoMensajeGanador = document.querySelector('[data-texto-mensaje-ganador]');
const elementoImagenGanador = document.querySelector('[data-imagen-ganador]');
const botonReiniciar = document.getElementById('botonReiniciar');

const CLASE_O = 'o'; // Estrella
const CLASE_X = 'x'; // Hongo
const URL_IMAGEN_ESTRELLA = 'estrella.png';
const URL_IMAGEN_HONGO = 'hongo.png';

const COMBINACIONES_GANADORAS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];
let esTurnoDeO; // true para Estrella (O), false para Hongo (X)

iniciarJuego();

botonReiniciar.addEventListener('click', iniciarJuego);

function iniciarJuego() {
  esTurnoDeO = true;
  actualizarIndicadorDeTurno();
  celdas.forEach(celda => {
    celda.classList.remove(CLASE_X);
    celda.classList.remove(CLASE_O);
    celda.innerHTML = '';
    celda.removeEventListener('click', manejarClick);
    celda.addEventListener('click', manejarClick, { once: true });
  });
  elementoMensajeGanador.classList.remove('mostrar');
}

function manejarClick(e) {
  const celda = e.target;
  const claseActual = esTurnoDeO ? CLASE_O : CLASE_X;
  colocarMarca(celda, claseActual);
  if (verificarVictoria(claseActual)) {
    terminarJuego(false);
  } else if (esEmpate()) {
    terminarJuego(true);
  } else {
    cambiarTurno();
    actualizarIndicadorDeTurno();
  }
}

function terminarJuego(empate) {
  if (empate) {
    elementoTextoMensajeGanador.innerText = '¡Empate!';
    elementoImagenGanador.style.display = 'none';
  } else {
    const imagenGanadoraSrc = esTurnoDeO ? URL_IMAGEN_ESTRELLA : URL_IMAGEN_HONGO;
    elementoImagenGanador.src = imagenGanadoraSrc;
    elementoImagenGanador.style.display = 'block';
    elementoTextoMensajeGanador.innerText = '¡Gana!';
  }
  elementoMensajeGanador.classList.add('mostrar');
}

function colocarMarca(celda, claseActual) {
  const img = document.createElement('img');
  img.src = esTurnoDeO ? URL_IMAGEN_ESTRELLA : URL_IMAGEN_HONGO;
  celda.appendChild(img);
  celda.classList.add(claseActual);
}

function cambiarTurno() {
  esTurnoDeO = !esTurnoDeO;
}

function actualizarIndicadorDeTurno() {
  indicadorJugadorO.classList.toggle('jugador-activo', esTurnoDeO);
  indicadorJugadorX.classList.toggle('jugador-activo', !esTurnoDeO);
}

function verificarVictoria(claseActual) {
  return COMBINACIONES_GANADORAS.some(combinacion => {
    return combinacion.every(indice => {
      return celdas[indice].classList.contains(claseActual);
    });
  });
}

function esEmpate() {
  return [...celdas].every(celda => {
    return celda.classList.contains(CLASE_X) || celda.classList.contains(CLASE_O);
  });
}