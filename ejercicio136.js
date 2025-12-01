let n104 = parseInt(prompt("Cantidad de valores:"));
let arr104 = [];

for (let i = 0; i < n104; i++) {
  arr104.push(parseFloat(prompt("Número:")));
}

let filtrado = arr104.filter(n => n >= 0);

alert("Arreglo sin negativos:\n" + filtrado.join(", "));
