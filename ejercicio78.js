let cantidad = parseInt(prompt("¿Cuántos números tendrá el arreglo?"));
let numeros = [];
let suma = 0;

for (let i = 0; i < cantidad; i++) {
  let valor = parseFloat(prompt("Ingrese un número:"));
  numeros.push(valor);
  suma += valor;
}

alert("La suma de los elementos es: " + suma);
