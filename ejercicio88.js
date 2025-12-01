let n61 = parseInt(prompt("Cantidad de números:"));
let sumaPos = 0;

for (let i = 0; i < n61; i++) {
  let valor = parseFloat(prompt("Número:"));
  if (valor > 0) sumaPos += valor;
}

alert("Suma de números positivos: " + sumaPos);
