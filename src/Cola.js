const Nodo = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this._tamanio = 0;
  }

  estaVacia() {
    return this._tamanio === 0;
  }

  tamanio() {
    return this._tamanio;
  }

  verFrente() {
    return this.frente ? this.frente.dato : null;
  }

  encolar(turno) {
    const nuevo = new Nodo(turno, null);
    if (this.estaVacia()) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }
    this._tamanio++;
  }

  desencolar() {
    if (this.estaVacia()) {
      return null;
    }
    const atendido = this.frente.dato;
    this.frente = this.frente.siguiente;
    this._tamanio--;
    if (this._tamanio === 0) {
      this.final = null;
    }
    return atendido;
  }
}

module.exports = Cola;