let matriz99 = [];
let sumaFilas = [];

for (let i = 0; i < 3; i++) {
  matriz99[i] = [];
  let sumaFila = 0;
  for (let j = 0; j < 3; j++) {
    matriz99[i][j] = parseFloat(prompt(`Valor (${i},${j}):`));
    sumaFila += matriz99[i][j];
  }
  sumaFilas.push(sumaFila);
}

alert("Suma por filas:\n" + sumaFilas.join("\n"));
