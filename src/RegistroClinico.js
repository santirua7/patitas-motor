const ListaEnlazada = require("./ListaEnlazada");

class RegistroClinico {
  constructor() {
    this.historiales = new Map();
  }

  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }

  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    const lista = this.historiales.get(mascota);
    lista.agregarAlFinal(atencion);
  }

  obtenerCostoTotal(mascota) {
    const lista = this.obtenerHistorial(mascota);
    if (!lista) return 0;
    let total = 0;
    lista.recorrer((atencion) => {
      total += atencion.costo;
    });
    return total;
  }

  obtenerUltimaVacunacion(mascota) {
    const lista = this.obtenerHistorial(mascota);
    if (!lista) return null;

    let ultimaVacuna = null;
    lista.recorrer((atencion) => {
      if (/vacun/i.test(atencion.motivo)) {
        ultimaVacuna = atencion;
      }
    });

    if (!ultimaVacuna) return null;
    return lista.buscar((item) => item === ultimaVacuna);
  }

  listarMascotas() {
    return Array.from(this.historiales.keys());
  }
}

module.exports = RegistroClinico;