let cuenta = parseFloat(prompt("Monto de la cuenta SAMUEL PRIETO NIAMPIRA:"));
let propina = parseInt(prompt("Porcentaje de propina (10, 15 o 20):"));
let total = cuenta + (cuenta * propina / 100);
alert(`Total con propina: $${total.toFixed(2)}`);
