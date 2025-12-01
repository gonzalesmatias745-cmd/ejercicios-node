let cant59 = parseInt(prompt("Cantidad de elementos:"));
let arr59 = [];

for (let i = 0; i < cant59; i++) {
  arr59.push(prompt("Elemento " + (i+1) + ":"));
}

let invertido = arr59.reverse();

alert("Arreglo invertido:\n" + invertido.join(", "));
