let n89 = parseInt(prompt("Cantidad de números:"));
let producto = 1;

for (let i = 0; i < n89; i++) {
  producto *= parseFloat(prompt("Número:"));
}

alert("Producto total: " + producto);
