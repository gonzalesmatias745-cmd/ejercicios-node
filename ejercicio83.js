let num56 = parseInt(prompt("Cantidad de números:"));
let impares = 0;

for (let i = 0; i < num56; i++) {
  let valor = parseInt(prompt("Número:"));
  if (valor % 2 !== 0) impares++;
}

alert("Cantidad de impares: " + impares);
