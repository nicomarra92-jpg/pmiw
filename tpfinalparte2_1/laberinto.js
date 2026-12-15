class Laberinto {
  constructor() {
    this.tamañoCelda = 50;
    this.columnas = width / this.tamañoCelda; // 16
    this.filas = height / this.tamañoCelda;   // 8
    this.celdas = [];

    this.armarGrilla();
    this.construirPared();
  }

  // Crea el arreglo bidimensional de objetos Celda
  armarGrilla() {
    for (let col = 0; col < this.columnas; col++) {
      this.celdas[col] = [];
      for (let fila = 0; fila < this.filas; fila++) {
        this.celdas[col][fila] = new Celda(col, fila, this.tamañoCelda);
      }
    }
  }

  
  construirPared() {
    // 1. Bordes exteriores de todo el mapa
    for (let col = 0; col < this.columnas; col++) {
      this.celdas[col][0].esPared = true; // tcho
      this.celdas[col][this.filas - 1].esPared = true; // Piso
    }
    for (let fila = 0; fila < this.filas; fila++) {
      this.celdas[0][fila].esPared = true; // pared izquierda
      this.celdas[this.columnas - 1][fila].esPared = true; // pared derecha
    }

    this.celdas[3][1].esPared = true;
    this.celdas[3][2].esPared = true;
    this.celdas[3][3].esPared = true;
    this.celdas[3][4].esPared = true;

    this.celdas[6][3].esPared = true;
    this.celdas[6][4].esPared = true;
    this.celdas[6][5].esPared = true;
    this.celdas[6][6].esPared = true;

    this.celdas[9][1].esPared = true;
    this.celdas[9][2].esPared = true;
    this.celdas[9][3].esPared = true;
    this.celdas[10][3].esPared = true;
    this.celdas[11][3].esPared = true;

    this.celdas[12][5].esPared = true;
    this.celdas[12][6].esPared = true;
    
    this.celdas[14][1].colocarPuerta(false); 
    this.celdas[14][6].colocarPuerta(true);  
  }

  //para saber si puede avanzar
  hayPared(col, fila) {
    if (col < 0 || col >= this.columnas || fila < 0 || fila >= this.filas) {
      return true;
    }
    return this.celdas[col][fila].esPared;
  }
  verificarPuertas(personaje) {
    for (let col = 0; col < this.columnas; col++) {
      for (let fila = 0; fila < this.filas; fila++) {
        let celdaActual = this.celdas[col][fila];
        if (celdaActual.puerta !== null) {
          let resultado = celdaActual.puerta.verificarContacto(personaje);
          if (resultado !== null) {
            return resultado; //devuelve ganar o perder
          }
        }
      }
    }
    return null;
  }

  dibujar() {
    for (let col = 0; col < this.columnas; col++) {
      for (let fila = 0; fila < this.filas; fila++) {
        this.celdas[col][fila].dibujar();
      }
    }
  }
}
