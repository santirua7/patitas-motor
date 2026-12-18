const {
  catalogoOriginal,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("./src/dominio/catalogo");
const Recepcion = require("./src/dominio/Recepcion");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Editor = require("./src/dominio/Editor");

console.log("=== 1. CATÁLOGO JERÁRQUICO ===");
listarCatalogo(catalogoOriginal);
console.log(
  `Total servicios: ${contarServicios(catalogoOriginal)} | Profundidad: ${profundidad(catalogoOriginal)}`
);

console.log("\n=== 2. SIMULACIÓN DE URGENCIAS ===");
const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "Toby", tipo: "General", llegada: "08:00", motivo: "Chequeo", costo: 60000 });
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia", llegada: "08:10", motivo: "Herida", costo: 95000 });
recepcion.registrarLlegada({ mascota: "Max", tipo: "General", llegada: "08:05", motivo: "Vacuna", costo: 75000 });
while (recepcion.tienePendientes()) {
  const actual = recepcion.llamarSiguiente();
  console.log(`Atiende (${actual.tipo}): ${actual.mascota} - llegada ${actual.llegada}`);
}

console.log("\n=== 3. CORRECCIÓN CON DESHACER Y REHACER ===");
const registro = new RegistroClinico();
const editor = new Editor(registro);
editor.agregar("Lola", { fecha: "10/10", motivo: "Error en Lola", veterinario: "Dr. X", costo: 50000 });
console.log(
  "Tras agregar error en Lola:",
  (registro.obtenerHistorial("Lola")?.aArreglo() ?? []).map((x) => x.motivo)
);
editor.deshacer();
console.log(
  "Tras deshacer:",
  (registro.obtenerHistorial("Lola")?.aArreglo() ?? []).map((x) => x.motivo)
);
editor.rehacer();
console.log(
  "Tras rehacer:",
  (registro.obtenerHistorial("Lola")?.aArreglo() ?? []).map((x) => x.motivo)
);
editor.deshacer();
editor.agregar("Toby", { fecha: "10/10", motivo: "Atención correcta en Toby", veterinario: "Dr. X", costo: 50000 });

console.log("\n=== 4. HISTORIALES FINALES ===");
for (const mascota of registro.listarMascotas()) {
  const lista = registro.obtenerHistorial(mascota);
  console.log(`${mascota}:`, lista ? lista.aArreglo() : []);
}

console.log("\n=== 5. BÚSQUEDA DE SERVICIO, RUTA Y PAQUETE ===");
const objetivo = "Gata";
const servicio = buscarServicio(catalogoOriginal, objetivo);
const ruta = rutaDeServicio(catalogoOriginal, objetivo);
const cirugias = catalogoOriginal.subcategorias.find((c) => c.nombre === "Cirugías");
const catEsterilizacion = cirugias?.subcategorias?.[0];
console.log("Servicio:", servicio);
console.log("Ruta:", ruta ? ruta.join(" -> ") : "No encontrado");
if (catEsterilizacion) {
  console.log(
    "Precio paquete Esterilización (10% desc.):",
    precioPaquete(catEsterilizacion).toLocaleString("es-CO"),
    "COP"
  );
} else {
  console.log("No se encontró la subcategoría Esterilización.");
}