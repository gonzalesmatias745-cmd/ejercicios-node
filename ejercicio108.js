let matriz79 = [];
let mayor79 = -Infinity;

for (let i = 0; i < 3; i++) {
  matriz79[i] = [];
  for (let j = 0; j < 3; j++) {
    matriz79[i][j] = parseFloat(prompt(`Valor (${i},${j}):`));
    if (matriz79[i][j] > mayor79) mayor79 = matriz79[i][j];
  }
}

alert("El mayor valor es: " + mayor79);
