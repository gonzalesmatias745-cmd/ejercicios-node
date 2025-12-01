let n87 = parseInt(prompt("Ingrese un número N:"));
let cuadrados = [];

for (let i = 1; i <= n87; i++) {
  cuadrados.push(i * i);
}

alert("Cuadrados:\n" + cuadrados.join(", "));
