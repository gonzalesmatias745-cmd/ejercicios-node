let matriz = [];
let suma78 = 0;

for (let i = 0; i < 3; i++) {
  matriz[i] = [];
  for (let j = 0; j < 3; j++) {
    matriz[i][j] = parseFloat(prompt(`Matriz[${i}][${j}]:`));
    suma78 += matriz[i][j];
  }
}

alert("La suma de la matriz es: " + suma78);
