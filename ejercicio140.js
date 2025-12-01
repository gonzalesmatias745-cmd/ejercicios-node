let matriz108 = [];
let suma108 = 0;

for (let i = 0; i < 3; i++) {
  matriz108[i] = [];
  for (let j = 0; j < 3; j++) {
    matriz108[i][j] = parseFloat(prompt(`Valor (${i},${j}):`));
    if (i === j) suma108 += matriz108[i][j];
  }
}

alert("Suma de la diagonal principal: " + suma108);
