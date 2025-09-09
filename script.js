/*
 * JUEGO: GOLPEA AL TOPO
 *
 * Objetivo: Crear un juego donde el jugador debe golpear topos que aparecen
 * aleatoriamente en diferentes agujeros para conseguir puntos.
 *
 * Pasos a seguir:
 * 1. Obtener todos los elementos necesarios del HTML
 * 2. Configurar los sonidos del juego
 * 3. Establecer variables principales del juego (tiempo y puntaje)
 * 4. Crear las funciones básicas del juego:
 *    - Iniciar juego
 *    - Mostrar y ocultar topos
 *    - Contar puntos
 *    - Terminar juego
 */

// 1. ELEMENTOS DEL HTML(DOM)

const hoyos = document.querySelectorAll(".item");
const contenedorJuego = document.querySelector(".container");
const btnIniciar = document.getElementById("start-game");
const btnReiniciar = document.getElementById("restart-game");
const mostrarTiempo = document.getElementById("time-count");
const mostrarPuntos = document.getElementById("score-count");

// 2. SONIDOS

const sonidoGolpe = new Audio("/sound/whack.mp3");
const musicaFondo = new Audio("/sound/music.mp3");
musicaFondo.loop = true; // Repetir musica en bucle
musicaFondo.volume = 0.3; // Ajustar el volumen de la musica

// 3. VARIABLES DEL JUEGO

let tiempo = 20;
let puntos = 0;
let temporizador;
let aparicionTopos;

// 4. FUNCIONES DEL JUEGO

// # Iniciar el juego

function iniciarJuego() {
  //reiniciar los valores
  tiempo = 20;
  puntos = 0;
  mostrarPuntos.textContent = puntos;
  mostrarTiempo.textContent = tiempo;

  //ocultar / mostrar botones
  btnIniciar.style.display = "none";
  btnReiniciar.style.display = "none";

  //iniciar musica
  musicaFondo.play();

  //iniciar la cuenta regresiva
  temporizador = setInterval(() => {
    tiempo--;
    mostrarTiempo.textContent = tiempo;
    if (tiempo <= 0) {
      terminarJuego();
    }
  }, 1000);

  //comienza a mostrar topos
  aparicionTopos = setInterval(mostrarTopo, 600);
}

// # mostrar topo
function mostrarTopo() {
    //si el juego termino no tiene  que hacer nada
    if (tiempo <= 0) {
        return; //corta la ejecucion
    }

    //seleccionar un hoyo aleatorio
    const posicionAleatoria= Math.floor(Math.random() * hoyos.length);
    const topo = hoyos[posicionAleatoria].querySelector(".mole");

    //mostrar el topo
    topo.classList.add("mole-appear")

    // ocultar el topo despues de un segundo
    setTimeout(() => {
        topo.classList.remove("mole-appear")
     }, 1000);
}

//terminar el juego
function terminarJuego () {
    clearInterval(temporizador)
    clearInterval(aparicionTopos)
    musicaFondo.pause();
    musicaFondo.currentTime = 0; // reinciiar la musica
    btnReiniciar.style.display = "block"
}

// 5. EVENTOS

// boton de inicio
btnIniciar.addEventListener("click", iniciarJuego)

// boton de reinicio
btnReiniciar.addEventListener("click", () => {
    btnIniciar.style.display = "block"
    btnReiniciar.style.display = "none";
})

//golpear topos

contenedorJuego.addEventListener("click", (e) => {
    
    if(e.target.classList.contains('mole-clicked')) {
        
        //sumar puntos
        puntos++;
        mostrarPuntos.textContent = puntos;

        //reproducir sonido de golpe al topo
        sonidoGolpe.currentTime = 0;
        sonidoGolpe.play();

        //mostrar texto "whack!" (de que atrapamos al topo)
        const arbusto = e.target.parentElement.previousElementSibling; // buscamos el arbusto
        const texto = document.createElement("span"); //creamos el span
        texto.className = "whack-text";
        texto.textContent = "Whack!";

        arbusto.appendChild(texto);

        //eliminar el texto despues de 400ms
        setTimeout (() => texto.remove(), 400);

      


    } 
})