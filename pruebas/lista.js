const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const lista = new ListaEnlazada();
console.log("Vacía inicial:", lista.estaVacia(), "Tamaño:", lista.obtenerTamanio());

lista.agregarAlFinal({ motivo: "Control general", costo: 50000 });
lista.agregarAlInicio({ motivo: "Vacuna", costo: 85000 });
lista.agregarAlFinal({ motivo: "Desparasitación", costo: 30000 });

console.log("Tamaño:", lista.obtenerTamanio());
console.log("Cabeza:", lista.cabeza?.dato?.motivo);
console.log("Cola:", lista.cola?.dato?.motivo);
console.log("Elementos:", lista.aArreglo().map((x) => x.motivo));