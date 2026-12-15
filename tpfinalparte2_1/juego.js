class Juego {
  constructor() {
    this.estado = "INICIO";
    this.laberinto = new Laberinto();
    this.personaje = new Personaje();
  }

  dibujar() {
    if (this.estado === "INICIO") {
      this.dibujarInicio();
    } else if (this.estado === "INSTRUCCIONES") {
      this.dibujarInstrucciones();
    } else if (this.estado === "CREDITOS") {
      this.dibujarCreditos();
    } else if (this.estado === "JUGANDO") {
      this.dibujarJugando();
    } else if (this.estado === "GANAR") {
      this.dibujarFinal("¡ESCAPASTE DEL LABERINTO!");
    } else if (this.estado === "PERDER") {
      this.dibujarFinal("CAÍSTE EN LA PUERTA FALSA");
    }
  }

  dibujarInicio() {
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("EL LABERINTO", width / 2, 120);

    textSize(18);
    text("Presioná ENTER para jugar", width / 2, 220);
    text("Presioná I para Instrucciones o C para Créditos", width / 2, 270);
  }

  dibujarInstrucciones() {
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(26);
    text("INSTRUCCIONES", width / 2, 80);
    textSize(16);
    text("Movete con las flechas del teclado.\nEncontrá la puerta correcta para escapar.\n\nPresioná V para volver", width / 2, 200);
  }

  dibujarCreditos() {
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(26);
    text("CRÉDITOS", width / 2, 80);
    textSize(16);
    text("Nicolás Marra", width / 2, 160);
    text("Comisión: 4 PMIW", width / 2, 195);
    text("Presioná V para volver", width / 2, 250);
  }

  dibujarJugando() {
    this.laberinto.dibujar();
    this.personaje.mover(this.laberinto);
    this.personaje.dibujar();
 
    let resultado = this.laberinto.verificarPuertas(this.personaje);
    if (resultado === "GANAR") {
      this.estado = "GANAR";
    } else if (resultado === "PERDER") {
      this.estado = "PERDER";
    }
  }

  dibujarFinal(mensaje) {
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(28);
    text(mensaje, width / 2, 160);
    textSize(18);
    text("Presioná R para reiniciar", width / 2, 240);
  }

  manejarTeclas() {
    if (this.estado === "INICIO") {
      if (keyCode === ENTER) this.estado = "JUGANDO";
      if (key === "i" || key === "I") this.estado = "INSTRUCCIONES";
      if (key === "c" || key === "C") this.estado = "CREDITOS";
    } else if (this.estado === "INSTRUCCIONES" || this.estado === "CREDITOS") {
      if (key === "v" || key === "V") this.estado = "INICIO";
    } else if (this.estado === "JUGANDO") {
      
    } else if (this.estado === "GANAR" || this.estado === "PERDER") {
      if (key === "r" || key === "R") this.reiniciar();
    }
  }

 

  reiniciar() {
    this.laberinto = new Laberinto();
    this.personaje = new Personaje();
    this.estado = "INICIO";
  }
}
