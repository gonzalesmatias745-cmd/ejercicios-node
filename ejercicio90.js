let cantidad63 = parseInt(prompt("Cantidad de palabras:"));
let mayor = "";

for (let i = 0; i < cantidad63; i++) {
  let palabra = prompt("Palabra:");
  if (palabra.length > mayor.length) {
    mayor = palabra;
  }
}

alert("La palabra más larga es: " + mayor);
