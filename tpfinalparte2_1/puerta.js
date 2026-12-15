class Puerta {
  constructor(col, fila, tamaño, esCorrecta) {
    this.col = col;
    this.fila = fila;
    this.tamaño = tamaño;
    this.esCorrecta = esCorrecta;
  }

  dibujar() {

    fill(218, 165, 32);
    stroke(60);
    rect(this.col * this.tamaño, this.fila * this.tamaño, this.tamaño, this.tamaño);
  }

  // verifica si el personaje esta parado sobre la puerta
  verificarContacto(personaje) {
    if (personaje.col === this.col && personaje.fila === this.fila) {
      if (this.esCorrecta) {
        return "GANAR";
      } else {
        return "PERDER";
      }
    }
    return null; 
  }
}
