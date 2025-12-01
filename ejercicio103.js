function aRadianes(grados) {
  return grados * (Math.PI / 180);
}

let g = parseFloat(prompt("Grados a convertir:"));
alert("Radianes: " + aRadianes(g));
