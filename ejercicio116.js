let frase86 = prompt("Ingrese una frase:");
let palabras86 = frase86.split(" ");

for (let i = 0; i < palabras86.length; i++) {
  palabras86[i] = palabras86[i][0].toUpperCase() + palabras86[i].slice(1);
}

alert("Resultado:\n" + palabras86.join(" "));
