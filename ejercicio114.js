function nombreMasLargo(lista) {
  let mayor = "";
  for (let nombre of lista) {
    if (nombre.length > mayor.length) mayor = nombre;
  }
  return mayor;
}

let cantidad84 = parseInt(prompt("Cantidad de nombres:"));
let nombres84 = [];

for (let i = 0; i < cantidad84; i++) {
  nombres84.push(prompt("Nombre " + (i+1) + ":"));
}

alert("El nombre más largo es: " + nombreMasLargo(nombres84));
