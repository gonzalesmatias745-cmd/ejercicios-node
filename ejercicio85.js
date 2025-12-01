let palabras = parseInt(prompt("¿Cuántas palabras ingresará?"));
let totalVocales = 0;
let vocales = "aeiouAEIOU";

for (let i = 0; i < palabras; i++) {
  let palabra = prompt("Palabra:");
  for (let j = 0; j < palabra.length; j++) {
    if (vocales.includes(palabra[j])) totalVocales++;
  }
}

alert("Total de vocales encontradas: " + totalVocales);
