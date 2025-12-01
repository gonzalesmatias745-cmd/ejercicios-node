function areaCirculo(r) {
  return Math.PI * r * r;
}

let radio = parseFloat(prompt("Radio del círculo:"));
alert("Área = " + areaCirculo(radio).toFixed(2));
