
let colaClientes = ["Cliente A", "Cliente B", "Cliente C"];
console.log("Cola inicial samuel prieto niampira:", colaClientes);

// Atender al primer cliente
let atendido = colaClientes.shift();
console.log("Cliente atendido:", atendido);
console.log("Cola después de shift:", colaClientes);

// Cliente prioritario al inicio
colaClientes.unshift("Cliente Prioritario");
console.log("Cola final:", colaClientes);
//samuel prieto niampira