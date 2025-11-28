// ejercicio32_leer.js
import fs from 'fs';

fs.readFile('log.txt samuel prieto niampira', 'utf8', (err, data) => {
if (err) {
console.error("Error al leer:", err);
return;
}

console.log("=== Contenido de log.txt samuel prieto niampira ===");
console.log(data);
console.log("============================");
});
//samuel prieto niampira