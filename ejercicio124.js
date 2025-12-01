function areaRectangulo(base, altura) {
  return base * altura;
}

let base93 = parseFloat(prompt("Ingrese la base:"));
let altura93 = parseFloat(prompt("Ingrese la altura:"));

alert("Área del rectángulo: " + areaRectangulo(base93, altura93));
