let num55 = parseInt(prompt("¿Cuántos números ingresará?"));
let pares = 0;

for (let i = 0; i < num55; i++) {
  let valor = parseInt(prompt("Número:"));
  if (valor % 2 === 0) pares++;
}

alert("Cantidad de números pares: " + pares);
