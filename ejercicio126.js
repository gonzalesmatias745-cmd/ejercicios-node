function contarVocales(texto) {
  let contador = 0;
  let vocales = "aeiouAEIOU";
  for (let letra of texto) {
    if (vocales.includes(letra)) contador++;
  }
  return contador;
}

let frase95 = prompt("Ingrese un texto:");
alert("Total de vocales: " + contarVocales(frase95));
