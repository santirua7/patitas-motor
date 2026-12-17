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
}



module.exports = ListaEnlazada;