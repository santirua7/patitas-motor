# Patitas — Motor de Historiales, Recepción y Catálogo Clínico (v1.0)

Proyecto en Node.js que implementa estructuras de datos enlazadas (lista simplemente enlazada, cola FIFO, pila LIFO) y recursividad para gestionar los historiales clínicos de mascotas, la sala de espera con prioridad de urgencias, la corrección de registros (deshacer/rehacer) y el catálogo jerárquico de servicios.

## Cómo ejecutar el proyecto

```bash

node pruebas/nodos.js
node pruebas/lista.js
node src/reporte.js
node pruebas/cola.js
node src/simulacion.js
```

---

## Día 1: Listas enlazadas e historiales clínicos (v0.1)

### MiniReto 1: Enlaces de 3 nodos de Lola

```text
cabeza
  │
  ▼
[02/02 | Vacunación anual | 85.000] ──► [15/03 | Control de peso | 40.000] ──► [20/05 | Limpieza dental | 150.000] ──► null
```

**Qué ocurre si se corta el enlace que sale de la cabeza (`cabeza.siguiente = null`):**
Desde `cabeza` solo es posible llegar al primer nodo (`Vacunación anual`). Los nodos de `Control de peso` y `Limpieza dental` quedan huérfanos en memoria porque en una lista simplemente enlazada no existe ningún otro puntero ni índice directo que permita alcanzarlos.

---