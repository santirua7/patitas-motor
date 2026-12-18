const RegistroClinico = require("./dominio/RegistroClinico");

const registro = new RegistroClinico();

// 8 atenciones de la muestra (Lola: 3, Toby: 3, Mía: 2 incluyendo control costo 0)
registro.registrarAtencion("Lola", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Lola", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
registro.registrarAtencion("Lola", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

registro.registrarAtencion("Toby", { fecha: "10/01", motivo: "Consulta general", veterinario: "Dr. Gómez", costo: 60000 });
registro.registrarAtencion("Toby", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Toby", { fecha: "18/06", motivo: "Desparasitación y examen", veterinario: "Dr. Gómez", costo: 120000 });

registro.registrarAtencion("Mía", { fecha: "12/02", motivo: "Cirugía menor", veterinario: "Dra. Ríos", costo: 280000 });
registro.registrarAtencion("Mía", { fecha: "19/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 });

for (const mascota of registro.listarMascotas()) {
  const lista = registro.obtenerHistorial(mascota);
  const total = registro.obtenerCostoTotal(mascota);
  const ultimaVac = registro.obtenerUltimaVacunacion(mascota);

  console.log(`\n=== ${mascota} ===`);
  lista.recorrer((a) => {
    const costoFmt = (Number(a?.costo) || 0).toLocaleString("es-CO");
    console.log(`  - ${a.fecha}: ${a.motivo} (${a.veterinario}) - ${costoFmt} COP`);
  });
  console.log(`Atenciones: ${lista.obtenerTamanio()}`);
  console.log(`Costo total: ${(Number(total) || 0).toLocaleString("es-CO")} COP`);
  console.log(
    `Última vacunación: ${ultimaVac ? `${ultimaVac.fecha} ${ultimaVac.motivo}` : "Sin registro"}`
  );
}