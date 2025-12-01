let frase97 = prompt("Ingrese una frase:");
let palabras97 = frase97.trim().split(/\s+/);
let contador97 = 0;

for (let palabra of palabras97) {
  if (palabra.length > 5) contador97++;
}

alert("Palabras con más de 5 letras: " + contador97);
