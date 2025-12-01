let matriz110 = [];
let traspuesta = [[], [], []];

for (let i = 0; i < 3; i++) {
  matriz110[i] = [];
  for (let j = 0; j < 3; j++) {
    matriz110[i][j] = parseFloat(prompt(`Valor (${i},${j}):`));
  }
}

for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    traspuesta[j][i] = matriz110[i][j];
  }
}

let salida = "";
for (let i = 0; i < 3; i++) {
  salida += traspuesta[i].join(" ") + "\n";
}

alert("Matriz traspuesta:\n" + salida);
