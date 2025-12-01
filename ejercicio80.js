let cant = parseInt(prompt("Cantidad de números:"));
let arr = [];
let mayor = -Infinity;

for (let i = 0; i < cant; i++) {
  let n = parseFloat(prompt("Ingrese un número:"));
  arr.push(n);
  if (n > mayor) mayor = n;
}

alert("El número mayor es: " + mayor);
