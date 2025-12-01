let n64 = parseInt(prompt("¿Cuántas notas ingresará?"));
let suma64 = 0;

for (let i = 0; i < n64; i++) {
  suma64 += parseFloat(prompt("Nota " + (i+1) + ":"));
}

alert("Promedio: " + (suma64 / n64).toFixed(2));
