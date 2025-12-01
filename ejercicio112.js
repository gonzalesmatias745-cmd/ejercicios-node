let matriz82 = [];
let suma82 = 0;
let totalElementos = 9;

for (let i = 0; i < 3; i++) {
  matriz82[i] = [];
  for (let j = 0; j < 3; j++) {
    matriz82[i][j] = parseFloat(prompt(`Valor (${i},${j}):`));
    suma82 += matriz82[i][j];
  }
}

alert("Promedio de la matriz: " + (suma82 / totalElementos).toFixed(2));
