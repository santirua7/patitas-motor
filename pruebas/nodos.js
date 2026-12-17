const Nodo = require("../src/Nodo");

const n3 = new Nodo({
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

const n2 = new Nodo(
  {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000,
  },
  n3
);

const cabeza = new Nodo(
  {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000,
  },
  n2
);

// Recorrido para imprimir atenciones
let actual = cabeza;
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(`${fecha} | ${motivo} | ${veterinario} | ${costo.toLocaleString("es-CO")} COP`);
  actual = actual.siguiente;
}

// Recorrido para sumar costos
let totalCosto = 0;
actual = cabeza;
while (actual !== null) {
  totalCosto += actual.dato.costo;
  actual = actual.siguiente;
}
console.log("Costo total de Lola:", totalCosto.toLocaleString("es-CO"), "COP");

// Prueba cortando el enlace desde cabeza y restaurándolo
const enlaceOriginal = cabeza.siguiente;
cabeza.siguiente = null;
console.log("Con enlace cortado, solo llega a:", cabeza.dato.motivo);
cabeza.siguiente = enlaceOriginal;