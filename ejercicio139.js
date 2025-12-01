let n107 = parseInt(prompt("Cantidad de números:"));
let arr107 = [];
let todosPositivos = true;

for (let i = 0; i < n107; i++) {
  let valor = parseFloat(prompt("Número:"));
  arr107.push(valor);
  if (valor <= 0) todosPositivos = false;
}

alert(todosPositivos ? "Todos son positivos." : "Hay valores no positivos.");
