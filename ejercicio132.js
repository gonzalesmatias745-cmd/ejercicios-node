let p1 = prompt("Primera palabra:").toLowerCase().replace(/ /g, "");
let p2 = prompt("Segunda palabra:").toLowerCase().replace(/ /g, "");

let ordenar = str => str.split("").sort().join("");

alert(ordenar(p1) === ordenar(p2) ? "Son anagramas." : "No son anagramas.");
