const Nodo = require("../src/estructuras/Nodo");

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

function imprimirCadena(nodoInicial) {
  let actual = nodoInicial;
  while (actual !== null) {
    const { fecha, motivo, veterinario, costo } = actual.dato;
    const costoFmt = Number(costo).toLocaleString("es-CO");
    console.log(`${fecha} | ${motivo} | ${veterinario} | ${costoFmt} COP`);
    actual = actual.siguiente;
  }
}

imprimirCadena(cabeza);

// Recorrido para sumar costos
let totalCosto = 0;
let actual = cabeza;
while (actual !== null) {
  totalCosto += Number(actual.dato.costo) || 0;
  actual = actual.siguiente;
}
console.log("Costo total de Lola:", totalCosto.toLocaleString("es-CO"), "COP");

// Prueba cortando el enlace desde cabeza y restaurándolo
const enlaceOriginal = cabeza.siguiente;
cabeza.siguiente = null;
console.log("Con enlace cortado, solo llega a:", cabeza.dato.motivo);
cabeza.siguiente = enlaceOriginal;
console.log("Enlace restaurado; siguiente nodo:", cabeza.siguiente?.dato?.motivo ?? null);