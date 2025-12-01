let frase90 = prompt("Ingrese una frase:");
let conteo = {};

for (let letra of frase90.replace(/ /g, "").toLowerCase()) {
  conteo[letra] = (conteo[letra] || 0) + 1;
}

let resultado = "";
for (let key in conteo) {
  resultado += `${key}: ${conteo[key]}\n`;
}

alert("Conteo de letras:\n" + resultado);
