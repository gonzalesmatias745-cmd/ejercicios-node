let tam = parseInt(prompt("Tamaño del arreglo:"));
let datos = [];

for (let i = 0; i < tam; i++) {
  datos.push(parseInt(prompt("Número " + (i+1) + ":")));
}

let buscar = parseInt(prompt("Número a buscar:"));
let encontrado = datos.includes(buscar);

alert(encontrado ? "Sí está en el arreglo." : "No se encuentra en el arreglo.");
