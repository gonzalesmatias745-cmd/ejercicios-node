let elementos = parseInt(prompt("Cantidad de números:"));
let lista = [];
let total = 0;

for (let i = 0; i < elementos; i++) {
  let valor = parseFloat(prompt("Número " + (i+1) + ":"));
  lista.push(valor);
  total += valor;
}

let promedio = total / elementos;
alert("Promedio: " + promedio);
