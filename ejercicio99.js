function mayor(a, b) {
  return a > b ? a : b;
}

let x = parseFloat(prompt("Número 1:"));
let y = parseFloat(prompt("Número 2:"));

alert("El mayor es: " + mayor(x, y));
