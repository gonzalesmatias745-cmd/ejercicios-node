let matriz92 = [];
let producto92 = 1;

for (let i = 0; i < 3; i++) {
  matriz92[i] = [];
  for (let j = 0; j < 3; j++) {
    matriz92[i][j] = parseFloat(prompt(`Valor (${i},${j}):`));
    producto92 *= matriz92[i][j];
  }
}

alert("El producto total es: " + producto92);
