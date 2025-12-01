let n68 = parseInt(prompt("Cantidad de números:"));
let arr68 = [];

for (let i = 0; i < n68; i++) {
  arr68.push(parseFloat(prompt("Número:")));
}

arr68.sort((a, b) => a - b);

alert("Arreglo ordenado: " + arr68.join(", "));
