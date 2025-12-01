let palabra67 = prompt("Ingrese una palabra:");
let vocales67 = "aeiouAEIOU";
let consonantes = 0;

for (let i = 0; i < palabra67.length; i++) {
  let letra = palabra67[i];
  if (!vocales67.includes(letra) && /[a-zA-Z]/.test(letra)) {
    consonantes++;
  }
}

alert("Consonantes encontradas: " + consonantes);
