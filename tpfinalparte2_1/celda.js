class Celda {
  constructor(col, fila, tamaño) {
    this.col = col;
    this.fila = fila;
    this.tamaño = tamaño;
    this.esPared = false; 
    this.puerta = null; 
  }

  colocarPuerta(esCorrecta) {
    this.puerta = new Puerta(this.col, this.fila, this.tamaño, esCorrecta);
  }

  dibujar() {
    stroke(60); 
    if (this.esPared) {
      fill(80, 50, 40); 
    } else {
      fill(220, 210, 170); 
    }
    rect(this.col * this.tamaño, this.fila * this.tamaño, this.tamaño, this.tamaño);

    if (this.puerta !== null) {
      this.puerta.dibujar();
    }
  }
}
