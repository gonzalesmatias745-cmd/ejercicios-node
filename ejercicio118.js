let n88 = parseInt(prompt("Tamaño de la matriz identidad:"));
let matriz88 = "";

for (let i = 0; i < n88; i++) {
  let fila = "";
  for (let j = 0; j < n88; j++) {
    fila += (i === j ? "1 " : "0 ");
  }
  matriz88 += fila + "\n";
}

alert("Matriz identidad:\n" + matriz88);
