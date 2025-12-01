let n96 = parseInt(prompt("Cantidad de números:"));
let suma96 = 0;

for (let i = 0; i < n96; i++) {
  let v96 = parseFloat(prompt("Número:"));
  if (v96 % 2 === 0) suma96 += v96;
}

alert("Suma de números pares: " + suma96);
