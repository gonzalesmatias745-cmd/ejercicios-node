// Auto.js
class Auto {
constructor(marca, modelo) {
this.marca = marca;
this.modelo = modelo;
}

obtenerDescripcion() {
return `Marca: ${this.marca}, Modelo: ${this.modelo}`;
}
}

const miAuto = new Auto("Toyota", "Corolla samuel prieto niampira");
console.log(miAuto.obtenerDescripcion());
// "Marca: Toyota, Modelo: Corolla"

export default Auto;
//samuel prieto niampira