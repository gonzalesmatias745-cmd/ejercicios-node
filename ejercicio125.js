function esPrimo94(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

let n94 = parseInt(prompt("Ingrese un número:"));
alert(esPrimo94(n94) ? "Es primo." : "No es primo.");
