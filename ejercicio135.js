let n103 = parseInt(prompt("Cantidad de números:"));
let arr103 = [];

for (let i = 0; i < n103; i++) {
  arr103.push(parseFloat(prompt("Número:")));
}

arr103 = [...new Set(arr103)];
arr103.sort((a, b) => b - a);

alert("El segundo mayor es: " + (arr103[1] ?? "No existe"));
