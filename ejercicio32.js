// Versión mejorada con validación
let valor1 = prompt("Ingrese primer valor SAMUEL PRIETO NIAMPIRA:");
let valor2 = prompt("Ingrese segundo valor SAMUEL PRIETO NIAMPIRA:");

// Conversión con base decimal
let n1 = parseInt(valor1, 10);
let n2 = parseInt(valor2, 10);

// Verificar conversión exitosa
if (isNaN(n1) || isNaN(n2)) {
alert("Por favor ingrese números válidos SAMUEL PRIETO NIAMPIRA");
} else {
let resultado = n1 + n2;
alert(`El resultado de ${n1} + ${n2} = ${resultado}`);
}