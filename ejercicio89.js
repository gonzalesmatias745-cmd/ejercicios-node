let n62 = parseInt(prompt("Cantidad de números:"));
let arreglo62 = [];

for (let i = 0; i < n62; i++) {
  arreglo62.push(parseInt(prompt("Número " + (i+1) + ":")));
}

let objetivo = parseInt(prompt("Número a contar:"));
let repeticiones = arreglo62.filter(n => n === objetivo).length;

alert("El número " + objetivo + " se repite " + repeticiones + " veces.");
