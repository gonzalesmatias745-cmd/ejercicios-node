let capital = parseFloat(prompt("Capital inicial SAMUEL PRIETO NIAMPIRA:"));
let tasa = parseFloat(prompt("Tasa anual (%):"));
let tiempo = parseFloat(prompt("Tiempo en años:"));
let interes = (capital * tasa * tiempo) / 100;
alert("Interés simple = $" + interes.toFixed(2));
