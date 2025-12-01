let cantidad54 = parseInt(prompt("Cantidad de números:"));
let arreglo54 = [];
let menor = Infinity;

for (let i = 0; i < cantidad54; i++) {
  let num = parseFloat(prompt("Número:"));
  arreglo54.push(num);
  if (num < menor) menor = num;
}

alert("El número menor es: " + menor);
