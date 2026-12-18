const Recepcion = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");

function horaAMinutos(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function minutosAHora(mins) {
  const h = String(Math.floor(mins / 60)).padStart(2, "0");
  const m = String(mins % 60).padStart(2, "0");
  return `${h}:${m}`;
}

function llamarSiguienteSeguro(recepcion) {
  if (typeof recepcion.llamarSiguienteSeguro === "function") {
    return recepcion.llamarSiguienteSeguro();
  }
  if (typeof recepcion.estaVacia === "function" && recepcion.estaVacia()) {
    console.log("Sala vacía: no hay turnos pendientes por llamar.");
    return null;
  }
  const turno = recepcion.llamarSiguiente();
  if (!turno) {
    console.log("Sala vacía: no hay turnos pendientes por llamar.");
    return null;
  }
  return turno;
}

const llegadas = [
  { mascota: "Toby", tipo: "General", llegada: "08:00", motivo: "Chequeo general", costo: 60000 },
  { mascota: "Max", tipo: "General", llegada: "08:05", motivo: "Vacuna refuerzo", costo: 75000 },
  { mascota: "Luna", tipo: "Urgencia", llegada: "08:10", motivo: "Corte en pata", costo: 95000 },
  { mascota: "Simón", tipo: "General", llegada: "08:20", motivo: "Control dental", costo: 80000 },
  { mascota: "Kira", tipo: "Urgencia", llegada: "08:25", motivo: "Vómito agudo", costo: 110000 },
  { mascota: "Nala", tipo: "General", llegada: "08:40", motivo: "Desparasitación", costo: 45000 },
  { mascota: "Rocky", tipo: "Urgencia", llegada: "09:00", motivo: "Golpe vehicular", costo: 140000 },
].sort((a, b) => horaAMinutos(a.llegada) - horaAMinutos(b.llegada));

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

// 4. Validación de seguridad con sala vacía
const turnoSinFila = llamarSiguienteSeguro(recepcion);
if (!turnoSinFila) {
  console.log("Verificación OK: llamar con sala vacía no produjo fallos.");
}

const duracionAtencion = 20;
let idxLlegada = 0;
let reloj = horaAMinutos(llegadas[0].llegada);
const reporteTurnos = [];

while (idxLlegada < llegadas.length || recepcion.tienePendientes()) {
  while (idxLlegada < llegadas.length && horaAMinutos(llegadas[idxLlegada].llegada) <= reloj) {
    recepcion.registrarLlegada(llegadas[idxLlegada]);
    idxLlegada++;
  }

  if (!recepcion.tienePendientes()) {
    reloj = horaAMinutos(llegadas[idxLlegada].llegada);
    continue;
  }

  const turno = llamarSiguienteSeguro(recepcion);
  if (!turno) {
    break;
  }

  const minLlegada = horaAMinutos(turno.llegada);
  const espera = reloj - minLlegada;

  reporteTurnos.push({
    orden: reporteTurnos.length + 1,
    mascota: turno.mascota,
    tipo: turno.tipo,
    llegada: turno.llegada,
    inicio: minutosAHora(reloj),
    espera,
  });

  // Avanza el reloj los 20 minutos completos de atención
  reloj += duracionAtencion;

  // Registra llegadas ocurridas durante la atención antes de guardar en Editor
  while (idxLlegada < llegadas.length && horaAMinutos(llegadas[idxLlegada].llegada) <= reloj) {
    recepcion.registrarLlegada(llegadas[idxLlegada]);
    idxLlegada++;
  }

  const atencionFinal = {
    fecha: "Sábado",
    motivo: turno.motivo,
    veterinario: "Dr. Turno",
    costo: turno.costo,
  };

  // 1 y 2. Registro vía Editor + simulación de error, deshacer y registro correcto
  if (turno.mascota === "Luna") {
    editor.agregar("Max", atencionFinal);
    editor.deshacer();
    editor.agregar("Luna", atencionFinal);
  } else {
    editor.agregar(turno.mascota, atencionFinal);
  }
}

// 3. Reporte de atención (orden, horas, esperas y promedios)
console.log("\n=== REPORTE DE ATENCIÓN (MAÑANA DEL SÁBADO) ===");
console.table(reporteTurnos);

const urgencias = reporteTurnos.filter((t) => t.tipo === "Urgencia");
const generales = reporteTurnos.filter((t) => t.tipo === "General");
const promUrg = urgencias.length > 0 ? urgencias.reduce((acc, t) => acc + t.espera, 0) / urgencias.length : 0;
const promGen = generales.length > 0 ? generales.reduce((acc, t) => acc + t.espera, 0) / generales.length : 0;

console.log(
  `Promedio espera Urgencias: ${promUrg.toFixed(2)} min | Sin espera (0 min): ${urgencias.filter((t) => t.espera === 0).length}`
);
console.log(
  `Promedio espera Generales: ${promGen.toFixed(2)} min | Sin espera (0 min): ${generales.filter((t) => t.espera === 0).length}`
);

// 3. Historiales actualizados al cierre
console.log("\n=== HISTORIALES ACTUALIZADOS ===");
let totalAtenciones = 0;

for (const mascota of registro.listarMascotas()) {
  const lista = registro.obtenerHistorial(mascota);
  const atenciones = lista.aArreglo();
  totalAtenciones += atenciones.length;

  console.log(`\n${mascota} (${atenciones.length} atención/es):`);
  for (const a of atenciones) {
    const costoFmt = (Number(a?.costo) || 0).toLocaleString("es-CO");
    console.log(
      `  - [${a.fecha}] ${a.motivo} | ${a.veterinario} | ${costoFmt} COP`
    );
  }
}

console.log(`\nTotal de atenciones registradas al cierre: ${totalAtenciones}`);