let n109 = parseInt(prompt("Tamaño de los arreglos:"));
let arr1 = [], arr2 = [], intercalado = [];

for (let i = 0; i < n109; i++) {
  arr1.push(prompt(`Arreglo 1 valor ${i+1}:`));
}
for (let i = 0; i < n109; i++) {
  arr2.push(prompt(`Arreglo 2 valor ${i+1}:`));
}

for (let i = 0; i < n109; i++) {
  intercalado.push(arr1[i], arr2[i]);
}

alert("Arreglo intercalado:\n" + intercalado.join(", "));
