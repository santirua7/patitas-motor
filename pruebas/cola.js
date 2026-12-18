const Cola = require("../src/Cola");

const cola = new Cola();
const turnos = [
  { mascota: "Lola", tutor: "Ana", horaLlegada: "08:00", motivo: "Vacuna" },
  { mascota: "Toby", tutor: "Luis", horaLlegada: "08:05", motivo: "Control" },
  { mascota: "Mía", tutor: "Sofía", horaLlegada: "08:10", motivo: "Herida" },
  { mascota: "Max", tutor: "Carlos", horaLlegada: "08:15", motivo: "Chequeo" },
  { mascota: "Kira", tutor: "Elena", horaLlegada: "08:20", motivo: "Tos" },
];

for (const t of turnos) {
  cola.encolar(t);
}

console.log("Tamaño tras encolar 5:", cola.tamanio());
console.log("Frente actual:", cola.verFrente().mascota);
console.log("Sale primero:", cola.desencolar().mascota);
console.log("Sale segundo:", cola.desencolar().mascota);
console.log("Tamaño restante:", cola.tamanio());

// Medición de 100.000 turnos: Cola con nodos vs Arreglo (push / shift)
const N = 100000;
const colaNodos = new Cola();

console.time("Cola Nodos - encolar 100k");
for (let i = 0; i < N; i++) {
  colaNodos.encolar({ id: i });
}
console.timeEnd("Cola Nodos - encolar 100k");

console.time("Cola Nodos - desencolar 100k");
while (!colaNodos.estaVacia()) {
  colaNodos.desencolar();
}
console.timeEnd("Cola Nodos - desencolar 100k");

const arreglo = [];
console.time("Arreglo - push 100k");
for (let i = 0; i < N; i++) {
  arreglo.push({ id: i });
}
console.timeEnd("Arreglo - push 100k");

console.time("Arreglo - shift 100k");
while (arreglo.length > 0) {
  arreglo.shift();
}
console.timeEnd("Arreglo - shift 100k");