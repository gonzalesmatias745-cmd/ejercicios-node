let precio = parseFloat(prompt("Ingrese el precio del producto SAMUEL PRIETO NIAMPIRA:"));
let descuento = parseInt(prompt("Ingrese el descuento (%):"));
let total = precio - (precio * descuento / 100);
alert("Precio final: $" + total.toFixed(2));
