let frase76 = prompt("Ingrese una frase:");
let buscar = prompt("Palabra a reemplazar:");
let nueva = prompt("Nueva palabra:");

let resultado76 = frase76.replaceAll(buscar, nueva);

alert("Resultado:\n" + resultado76);
