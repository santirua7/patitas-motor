# Patitas — Motor de historiales clínicos, recepción y catálogo

Motor modular desarrollado en JavaScript (Node.js) con estructuras de datos implementadas desde cero para gestionar la operación de la clínica veterinaria **Patitas**: historiales clínicos por mascota, sala de espera con prioridad de urgencias, historial de acciones reversibles (`deshacer`/`rehacer`) y consultas recursivas sobre el catálogo de servicios.

---

## Estructuras implementadas y su uso en Patitas

| Estructura | Archivo | Principio | Uso en Patitas | Complejidad principal |
| :--- | :--- | :--- | :--- | :--- |
| **`Nodo`** | `src/estructuras/Nodo.js` | Enlace simple | Unidad base de `ListaEnlazada`, `Cola` y `Pila` | Acceso / creación: $O(1)$ |
| **`ListaEnlazada`** | `src/estructuras/ListaEnlazada.js` | Secuencial | Almacena el historial clínico de cada mascota | `agregarAlInicio` / `agregarAlFinal` / `obtenerTamanio`: $O(1)$; `buscar` / `eliminar` / `insertarDespuesDe`: $O(n)$ |
| **`Cola`** | `src/estructuras/Cola.js` | FIFO | Turnos de espera separados en `urgencias` y `generales` | `encolar` / `desencolar` / `verFrente`: $O(1)$ |
| **`Pila`** | `src/estructuras/Pila.js` | LIFO | Pilas de `deshacer` y `rehacer` del editor clínico | `apilar` / `desapilar` / `verTope`: $O(1)$ |
| **Árbol jerárquico** | `src/dominio/catalogo.js` | Recursivo | Catálogo de categorías y servicios con búsqueda, rutas y paquetes | Recorrido completo: $O(n)$; memoria de pila: $O(h)$ |

---

## Módulos de dominio

* **`RegistroClinico` (`src/dominio/RegistroClinico.js`):** administra los historiales de cada mascota usando `ListaEnlazada`.
* **`Recepcion` (`src/dominio/Recepcion.js`):** coordina dos colas (`urgencias` y `generales`), prioriza urgencias al llamar al siguiente turno e incluye validación segura para evitar fallos con la sala vacía.
* **`Editor` (`src/dominio/Editor.js`):** envuelve `RegistroClinico` con doble pila (`deshacer` y `rehacer`) para revertir o reaplicar registros sin perder el orden del historial.
* **`catalogo.js` (`src/dominio/catalogo.js`):** operaciones recursivas sobre el árbol de servicios:
  * `buscarServicio(categoria, nombre)` — búsqueda con retorno temprano.
  * `rutaDeServicio(categoria, nombre)` — arreglo con la ruta completa o `null`.
  * `precioPaquete(categoria, descuento = 0.1)` — suma recursiva separada del descuento único al final.
  * `serviciosEnRango(categoria, min, max)` — filtrado por precio en cualquier nivel.
* **`simulacion.js` (`src/simulacion.js`):** simulación completa de la mañana del sábado (7 turnos de 20 min, promedios de espera, corrección de un error de recepción vía `Editor`, validación con sala vacía, reporte final e historiales actualizados).

---

## Estructura del proyecto

```text
patitas/
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── catalogo.js
│   ├── reporte.js
│   └── simulacion.js
├── demo.js
├── bitacora.md
└── README.md