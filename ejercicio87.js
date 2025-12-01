let cantidad60 = parseInt(prompt("Cantidad de elementos:"));
let array60 = [];

for (let i = 0; i < cantidad60; i++) {
  array60.push(prompt("Elemento " + (i+1) + ":"));
}

let sinRepetidos = [...new Set(array60)];

alert("Sin duplicados:\n" + sinRepetidos.join(", "));
