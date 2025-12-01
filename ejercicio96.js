let n69 = parseInt(prompt("Cantidad de números:"));
let arr69 = [];

for (let i = 0; i < n69; i++) {
  arr69.push(parseFloat(prompt("Número:")));
}

arr69.sort((a, b) => b - a);

alert("Arreglo descendente: " + arr69.join(", "));
