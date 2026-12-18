const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this._tamanio = 0;
  }

  estaVacia() {
    return this._tamanio === 0;
  }

  tamanio() {
    return this._tamanio;
  }

  verTope() {
    return this.tope ? this.tope.dato : null;
  }

  apilar(elemento) {
    this.tope = new Nodo(elemento, this.tope);
    this._tamanio++;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const valor = this.tope.dato;
    this.tope = this.tope.siguiente;
    this._tamanio--;
    return valor;
  }

  limpiar() {
    this.tope = null;
    this._tamanio = 0;
  }
}

module.exports = Pila;