const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato, this.cabeza);
    this.cabeza = nuevo;
    if (this.cola === null) {
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato, null);
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    let indice = 0;
    while (actual !== null) {
      callback(actual.dato, indice);
      actual = actual.siguiente;
      indice++;
    }
  }

  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato, actual.siguiente);
        actual.siguiente = nuevo;
        if (actual === this.cola) {
          this.cola = nuevo;
        }
        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  eliminar(condicion) {
    if (this.estaVacia()) {
      return null;
    }

    // Caso 1: eliminar la cabeza
    if (condicion(this.cabeza.dato)) {
      const eliminado = this.cabeza.dato;
      this.cabeza = this.cabeza.siguiente;
      this.tamanio--;
      if (this.tamanio === 0) {
        this.cola = null;
      }
      return eliminado;
    }

    // Caso 2: eliminar intermedio o cola
    let anterior = this.cabeza;
    let actual = this.cabeza.siguiente;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const eliminado = actual.dato;
        anterior.siguiente = actual.siguiente;
        if (actual === this.cola) {
          this.cola = anterior;
        }
        this.tamanio--;
        return eliminado;
      }
      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

  tamanioRecursivo(nodo = this.cabeza) {
    if (nodo === null) return 0;
    return 1 + this.tamanioRecursivo(nodo.siguiente);
  }

  sumarRecursivo(selector = (dato) => dato, nodo = this.cabeza) {
    if (nodo === null) return 0;
    const valor = Number(selector(nodo.dato)) || 0;
    return valor + this.sumarRecursivo(selector, nodo.siguiente);
  }

  costoTotalRecursivo(nodo = this.cabeza) {
    return this.sumarRecursivo((dato) => dato?.costo, nodo);
  }

  buscarRecursivo(condicion, nodo = this.cabeza) {
    if (nodo === null) return null;
    if (condicion(nodo.dato)) return nodo.dato;
    return this.buscarRecursivo(condicion, nodo.siguiente);
  }

  imprimirAlReves(nodo = this.cabeza, formatear = null) {
    if (nodo === null) return;
    this.imprimirAlReves(nodo.siguiente, formatear);
    if (typeof formatear === "function") {
      console.log(formatear(nodo.dato));
      return;
    }
    const { fecha, motivo, costo } = nodo.dato ?? {};
    const costoFmt = Number(costo || 0).toLocaleString("es-CO");
    console.log(`${fecha ?? ""} - ${motivo ?? ""} (${costoFmt} COP)`);
  }
}

module.exports = ListaEnlazada;