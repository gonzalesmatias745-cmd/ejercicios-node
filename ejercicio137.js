let matriz105 = [];
let sumaColumnas = [0, 0, 0];

for (let i = 0; i < 3; i++) {
  matriz105[i] = [];
  for (let j = 0; j < 3; j++) {
    matriz105[i][j] = parseFloat(prompt(`Valor (${i},${j}):`));
    sumaColumnas[j] += matriz105[i][j];
  }
}

alert("Suma de columnas:\n" + sumaColumnas.join("\n"));
