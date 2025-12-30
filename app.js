class Cronometro {
  constructor() {
    this.inicio = Date.now();
  }

  mostrarTiempo() {
    const ahora = Date.now();
    const diferencia = ahora - this.inicio;

    const segundosTotales = Math.floor(diferencia / 1000);
    const minutos = Math.floor(segundosTotales / 60);
    const segundos = segundosTotales % 60;

    return `${minutos} minutos y ${segundos} segundos`;
  }

  reiniciar() {
    this.inicio = Date.now();
  }
}

// Crear objeto cronómetro
const cronometro = new Cronometro();

// Funciones para botones
function mostrarTiempo() {
  document.getElementById("tiempo").textContent =
    cronometro.mostrarTiempo();
}

function reiniciarCronometro() {
  cronometro.reiniciar();
  document.getElementById("tiempo").textContent =
    "Cronómetro reiniciado";
}

class Sumatoria {
  constructor(numeroBase) {
    this.base = numeroBase;
    this.contador = 1;
    this.resultado = 0;

    // Primera línea generada por el constructor
    this.mostrar(`Número base inicial: ${this.base}`);
  }

  sumar() {
    this.resultado += this.contador;
    this.mostrar(
      `Sumando ${this.contador} → Resultado parcial: ${this.resultado}`
    );
    this.contador++;
  }

  mostrar(texto) {
    const div = document.getElementById("resultadoSumatoria");
    const p = document.createElement("p");
    p.textContent = texto;
    div.appendChild(p);
  }
}

// Crear objeto con número aleatorio entre 1 y 10
const numeroAleatorio = Math.floor(Math.random() * 10) + 1;
const sumatoria = new Sumatoria(numeroAleatorio);

// Función botón
function ejecutarSumatoria() {
  sumatoria.sumar();
}
