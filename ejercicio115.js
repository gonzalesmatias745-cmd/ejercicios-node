let n85 = parseInt(prompt("Cantidad de números:"));
let negativos85 = 0;

for (let i = 0; i < n85; i++) {
  let valor = parseFloat(prompt("Número:"));
  if (valor < 0) negativos85++;
}

alert("Cantidad de valores negativos: " + negativos85);
