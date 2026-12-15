let juego;

function setup() {
  createCanvas(800, 400);
  juego = new Juego();
}

function draw() {
  background(0);
  juego.dibujar();
}



function keyPressed() {
  juego.manejarTeclas();
}
