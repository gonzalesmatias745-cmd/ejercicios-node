let num100 = parseInt(prompt("Ingrese un número:"));
let contador100 = 0;
let temp = num100;

while (temp > 0) {
  temp = Math.floor(temp / 10);
  contador100++;
}

alert("Cantidad de dígitos: " + contador100);
