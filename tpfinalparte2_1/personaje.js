class Personaje {
  constructor() {
    this.col = 1; 
    this.fila = 1; 
    this.tamaño = 50; 

    // control de velocidad (1 paso cada 150 milisegundos)
    this.retrasoMovimiento = 150;
    this.ultimoMovimiento = 0;
  }

  mover(laberinto) {
    
    if (millis() - this.ultimoMovimiento > this.retrasoMovimiento) {
      let nuevaCol = this.col;
      let nuevaFila = this.fila;

      if (keyIsDown(LEFT_ARROW)) {
        nuevaCol--;
      } else if (keyIsDown(RIGHT_ARROW)) {
        nuevaCol++;
      } else if (keyIsDown(UP_ARROW)) {
        nuevaFila--;
      } else if (keyIsDown(DOWN_ARROW)) {
        nuevaFila++;
      }

     
      if (nuevaCol !== this.col || nuevaFila !== this.fila) {
        // ...le preguntamos al laberinto si la celda destino está libre
        if (!laberinto.hayPared(nuevaCol, nuevaFila)) {
          this.col = nuevaCol;
          this.fila = nuevaFila;
        }
        this.ultimoMovimiento = millis();
      }
    }
  }

  dibujar() {
    fill(40, 120, 220); 
    noStroke();
    let centroX = this.col * this.tamaño + this.tamaño / 2;
    let centroY = this.fila * this.tamaño + this.tamaño / 2;
    ellipse(centroX, centroY, this.tamaño * 0.7);
  }
}
