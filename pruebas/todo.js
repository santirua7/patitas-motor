const assert = require("assert");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const {
  catalogoOriginal,
  contarServicios,
  buscarServicio,
  precioPaquete,
} = require("../src/dominio/catalogo");

let huboFallas = false;

function comprobar(nombre, fn) {
  try {
    fn();
    console.log(`OK    | ${nombre}`);
  } catch (err) {
    huboFallas = true;
    console.log(`FALLA | ${nombre}: ${err.message}`);
  }
}

comprobar("ListaEnlazada - caso normal", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal({ costo: 100 });
  lista.agregarAlInicio({ costo: 50 });
  assert.strictEqual(lista.obtenerTamanio(), 2);
  assert.deepStrictEqual(lista.aArreglo(), [{ costo: 50 }, { costo: 100 }]);
});

comprobar("ListaEnlazada - borde eliminar vacía", () => {
  const lista = new ListaEnlazada();
  assert.strictEqual(lista.eliminar(() => true), null);
  assert.strictEqual(lista.obtenerTamanio(), 0);
});

comprobar("Cola - caso normal FIFO", () => {
  const cola = new Cola();
  cola.encolar("A");
  cola.encolar("B");
  assert.strictEqual(cola.verFrente(), "A");
  assert.strictEqual(cola.desencolar(), "A");
  assert.strictEqual(cola.tamanio(), 1);
});

comprobar("Cola - borde desencolar vacía", () => {
  const cola = new Cola();
  assert.strictEqual(cola.desencolar(), null);
  assert.strictEqual(cola.estaVacia(), true);
});

comprobar("Pila - caso normal LIFO", () => {
  const pila = new Pila();
  pila.apilar(1);
  pila.apilar(2);
  assert.strictEqual(pila.verTope(), 2);
  assert.strictEqual(pila.desapilar(), 2);
});

comprobar("Pila - borde desapilar vacía", () => {
  const pila = new Pila();
  assert.strictEqual(pila.desapilar(), null);
  assert.strictEqual(pila.estaVacia(), true);
});

comprobar("Catálogo - conteo y búsqueda", () => {
  assert.strictEqual(contarServicios(catalogoOriginal), 9);
  assert.strictEqual(buscarServicio(catalogoOriginal, "Peluquería"), null);
  const cirugias = catalogoOriginal.subcategorias.find((c) => c.nombre === "Cirugías");
  const esterilizacion = cirugias?.subcategorias?.[0];
  assert.ok(esterilizacion, "No se encontró la subcategoría de esterilización");
  assert.strictEqual(precioPaquete(esterilizacion), 567000);
});

if (huboFallas) {
  process.exitCode = 1;
}