const Pila = require("../estructuras/Pila");
const ListaEnlazada = require("../estructuras/ListaEnlazada");

class Editor {
  constructor(registroClinico) {
    this.registro = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  _obtenerPosicion(mascota, datoBuscado) {
    const lista = this.registro.obtenerHistorial(mascota);
    if (!lista) return 0;
    let pos = 0;
    let encontrado = -1;
    lista.recorrer((item, idx) => {
      if (item === datoBuscado && encontrado === -1) {
        encontrado = idx;
      }
      pos = idx + 1;
    });
    return encontrado !== -1 ? encontrado : pos;
  }

  _insertarEnPosicion(mascota, dato, posicion) {
    if (!this.registro.historiales.has(mascota)) {
      this.registro.registrarAtencion(mascota, dato);
      return;
    }
    const lista = this.registro.obtenerHistorial(mascota);
    if (posicion <= 0 || lista.estaVacia()) {
      lista.agregarAlInicio(dato);
      return;
    }
    if (posicion >= lista.obtenerTamanio()) {
      lista.agregarAlFinal(dato);
      return;
    }

    const items = lista.aArreglo();
    items.splice(posicion, 0, dato);
    const nuevaLista = new ListaEnlazada();
    for (const item of items) {
      nuevaLista.agregarAlFinal(item);
    }
    this.registro.historiales.set(mascota, nuevaLista);
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    const posicion = this._obtenerPosicion(mascota, atencion);
    this.pilaDeshacer.apilar({
      tipo: "agregar",
      mascota,
      atencion,
      posicion,
    });
    this.pilaRehacer.limpiar();
  }

  eliminar(mascota, condicion) {
    const lista = this.registro.obtenerHistorial(mascota);
    if (!lista) return null;

    const posicion = (() => {
      let idxEncontrado = -1;
      lista.recorrer((item, idx) => {
        if (idxEncontrado === -1 && condicion(item)) {
          idxEncontrado = idx;
        }
      });
      return idxEncontrado;
    })();

    const eliminada = lista.eliminar(condicion);
    if (eliminada) {
      this.pilaDeshacer.apilar({
        tipo: "eliminar",
        mascota,
        atencion: eliminada,
        posicion,
      });
      this.pilaRehacer.limpiar();
    }
    return eliminada;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return false;
    }
    const accion = this.pilaDeshacer.desapilar();
    if (accion.tipo === "agregar") {
      const lista = this.registro.obtenerHistorial(accion.mascota);
      if (lista) {
        lista.eliminar((item) => item === accion.atencion);
      }
    } else if (accion.tipo === "eliminar") {
      this._insertarEnPosicion(accion.mascota, accion.atencion, accion.posicion);
    }
    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return false;
    }
    const accion = this.pilaRehacer.desapilar();
    if (accion.tipo === "agregar") {
      this._insertarEnPosicion(accion.mascota, accion.atencion, accion.posicion);
    } else if (accion.tipo === "eliminar") {
      const lista = this.registro.obtenerHistorial(accion.mascota);
      if (lista) {
        lista.eliminar((item) => item === accion.atencion);
      }
    }
    this.pilaDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;