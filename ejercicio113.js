let n83 = parseInt(prompt("Cantidad de números:"));
let arr83 = [];
let contador83 = 0;

for (let i = 0; i < n83; i++) {
  let valor = parseFloat(prompt("Número:"));
  arr83.push(valor);
  if (valor > 50) contador83++;
}

alert("Números mayores a 50: " + contador83);
