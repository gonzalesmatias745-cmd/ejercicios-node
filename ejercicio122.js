let matriz91 = [];
let menor91 = Infinity;

for (let i = 0; i < 3; i++) {
  matriz91[i] = [];
  for (let j = 0; j < 3; j++) {
    matriz91[i][j] = parseFloat(prompt(`Valor (${i},${j}):`));
    if (matriz91[i][j] < menor91) menor91 = matriz91[i][j];
  }
}

alert("El menor valor es: " + menor91);
