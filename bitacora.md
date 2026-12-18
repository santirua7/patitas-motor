### MiniReto 2: 6 combinaciones de inserción en `ListaEnlazada`

1. **Insertar al inicio en lista vacía:**
   `antes`: `cabeza = null`, `cola = null`, `tamanio = 0`
   `después`: `cabeza -> [A] -> null`, `cola -> [A]`, `tamanio = 1`
2. **Insertar al final en lista vacía:**
   `antes`: `cabeza = null`, `cola = null`, `tamanio = 0`
   `después`: `cabeza -> [A] -> null`, `cola -> [A]`, `tamanio = 1`
3. **Insertar al inicio con 1 nodo `[A]`:**
   `después`: `cabeza -> [B] -> [A] -> null`, `cola -> [A]`, `tamanio = 2`
4. **Insertar al final con 1 nodo `[A]`:**
   `después`: `cabeza -> [A] -> [B] -> null`, `cola -> [B]`, `tamanio = 2`
5. **Insertar al inicio con varios nodos `[A] -> [B]`:**
   `después`: `cabeza -> [C] -> [A] -> [B] -> null`, `cola -> [B]`, `tamanio = 3`
6. **Insertar al final con varios nodos `[A] -> [B]`:**
   `después`: `cabeza -> [A] -> [B] -> [C] -> null`, `cola -> [C]`, `tamanio = 3`

---

## MiniReto 3: Insertar, buscar y eliminar en `ListaEnlazada`

### 1. Complejidad de cada operación (`n` = cantidad de nodos)

| Operación                             | Tiempo (mejor caso)   | Tiempo (peor caso)    | Espacio auxiliar  | Por qué |
| :---                                  | :---:                 | :---:                 | :---:             | :--- |
| `buscar(condicion)`                   | $O(1)$                | $O(n)$                | $O(1)$            | Si el dato está en la cabeza lo encuentra de inmediato; en el peor caso recorre toda la lista hasta `null`. |
| `insertarDespuesDe(condicion, dato)`  | $O(1)$                | $O(n)$                | $O(1)$            | Enlazar el nuevo nodo es $O(1)$, pero localizar el nodo que cumple la condición requiere recorrer la lista. Si se inserta al final, actualiza `this.cola`. |
| `eliminar(condicion)`                 | $O(1)$                | $O(n)$                | $O(1)$            | Quitar la cabeza es $O(1)$ porque solo adelanta `this.cabeza`. Quitar un nodo intermedio o la cola exige recorrer para encontrar el nodo anterior y reenlazar. |

### 2. ¿Por qué eliminar la cola en una lista simplemente enlazada requiere recorrerla?

En una **lista simplemente enlazada**, cada nodo guarda únicamente una referencia hacia adelante (`siguiente`) y no tiene puntero hacia atrás (`anterior`). Aunque `this.cola` nos permite llegar directo al último nodo en $O(1)$, para eliminarlo necesitamos modificar el **penúltimo nodo**: cambiar su propiedad `siguiente` a `null` y hacer que `this.cola` apunte a él. Como no existe forma de retroceder desde `this.cola`, la única opción es empezar en `this.cabeza` y avanzar nodo por nodo hasta encontrar aquel cuyo `siguiente` sea la cola actual ($O(n)$).

### 3. Diagrama de casos (cabeza, medio y cola)

```text
Eliminar cabeza:
  Antes:   cabeza -> [A] -> [B] -> [C] -> null   (cola -> [C])
  Después: cabeza -> [B] -> [C] -> null          (cola -> [C])

Eliminar medio:
  Antes:   cabeza -> [A] -> [B] -> [C] -> null
  Después: cabeza -> [A] --------> [C] -> null   (A.siguiente = B.siguiente)

Eliminar cola:
  Antes:   cabeza -> [A] -> [B] -> [C] -> null   (cola -> [C])
  Después: cabeza -> [A] -> [B] -> null          (B.siguiente = null, cola -> [B])

Insertar después de la cola ([D] después de [C]):
  1. D.siguiente = C.siguiente  (null)
  2. C.siguiente = D
  3. cola = D
```

### 4. Las 6 situaciones de prueba verificadas

1. **Eliminar en lista vacía:** devuelve `null`, `cabeza = null`, `cola = null`, `tamanio = 0`.
2. **Quitar el único nodo:** devuelve el dato eliminado, `cabeza = null`, `cola = null`, `tamanio = 0`.
3. **Quitar la cabeza (con más nodos):** devuelve el primer dato, `cabeza` avanza al segundo nodo y `tamanio` baja en 1.
4. **Quitar la cola:** devuelve el último dato, `cola` retrocede al penúltimo nodo con `siguiente = null` y `tamanio` baja en 1.
5. **Eliminar un dato ausente:** devuelve `null`, no altera ningún enlace y conserva `tamanio`.
6. **Insertar después de la cola:** enlaza el nuevo nodo al final, actualiza `this.cola` al nuevo nodo y aumenta `tamanio` en 1.

---

### MiniReto 4: Comparación Lista enlazada vs. Arreglo de JavaScript

| Operación                         | `ListaEnlazada` (con cabeza y cola)   | Arreglo de JavaScript |
| :---                              | :---:                                 | :---: |
| Agregar al final                  | $O(1)$                                | $O(1)$ amortizado |
| Agregar al inicio                 | $O(1)$                                | $O(n)$ |
| Acceder a la atención número `k`  | $O(k)$, hasta $O(n)$                  | $O(1)$ por índice |
| Buscar                            | $O(n)$ en el peor caso                | $O(n)$ en el peor caso |
| Eliminar la primera               | $O(1)$ al mover la cabeza             | $O(n)$ con `shift()` |

* **Justificación:** Se usa una `ListaEnlazada` por mascota porque permite agregar atenciones al final en $O(1)$ y manipular extremos sin desplazar elementos contiguos en memoria. Además, el control posquirúrgico de Mía (`costo: 0`) se conserva porque el contador de atenciones y el costo acumulado responden preguntas distintas.

---

### MiniReto 5: Diagrama y medición de la Cola FIFO

```text
Encolar Lola, Toby, Mía:
frente ──► [Lola] ──► [Toby] ──► [Mía] ◄── final

Después de desencolar una vez (sale Lola):
frente ──► [Toby] ──► [Mía] ◄── final
```

**Rendimiento con 100.000 turnos (reemplaza con tus tiempos de consola):**
| Estructura | Encolar / `push` (100k) | Desencolar / `shift` (100k) | Complejidad |
| :--- | :---: | :---: | :---: |
| `Cola` con nodos | `~X ms` | `~X ms` | $O(1)$ / $O(1)$ |
| `Array` (`push` / `shift`) | `~X ms` | `~X ms` | $O(1)$ amort. / $O(n)$ por operación |

*Con `shift()` en un arreglo, cada extracción obliga a reindexar todos los elementos restantes, generando un costo total cuadrático $O(n^2)$ para vaciar 100.000 elementos.*

---

### MiniReto 6 y 8: Traza manual de la simulación del sábado

| Orden | Mascota   | Tipo      | Llegada   | Inicio    | Espera    |
| :---: | :---      | :---      | :---:     | :---:     | :---:     |
| 1     | Toby      | General   | 08:00     | 08:00     | 0 min     |
| 2     | Luna      | Urgencia  | 08:10     | 08:20     | 10 min    |
| 3     | Kira      | Urgencia  | 08:25     | 08:40     | 15 min    |
| 4     | Rocky     | Urgencia  | 09:00     | 09:00     | 0 min     |
| 5     | Max       | General   | 08:05     | 09:20     | 75 min    |
| 6     | Simón     | General   | 08:20     | 09:40     | 80 min    |
| 7     | Nala      | General   | 08:40     | 10:00     | 80 min    |

* **Promedio de espera Urgencias:** $(10 + 15 + 0) / 3 \approx 8{,}33$ minutos.
* **Promedio de espera Consultas generales:** $(0 + 75 + 80 + 80) / 4 = 58{,}75$ minutos.
* **Caso borde:** al llamar `llamarSiguiente()` con la sala vacía devuelve `null` y muestra un mensaje sin lanzar error.

---

### Comparación del cálculo manual vs. ejecución (`node src/simulacion.js`)

Al comparar la tabla calculada a mano con la salida de `src/simulacion.js`, los **7 turnos**, sus **horas de inicio**, sus **minutos de espera** y ambos **promedios** coinciden sin diferencias:

| Orden | Mascota   | Tipo      | Llegada   | Inicio (manual)   | Inicio (programa) | Espera |
| :---: | :---      | :---      | :---:     | :---:             | :---:             | :---: |
| 1     | Toby      | General   | 08:00     | 08:00             | 08:00             | 0 min |
| 2     | Luna      | Urgencia  | 08:10     | 08:20             | 08:20             | 10 min |
| 3     | Kira      | Urgencia  | 08:25     | 08:40             | 08:40             | 15 min |
| 4     | Rocky     | Urgencia  | 09:00     | 09:00             | 09:00             | 0 min |
| 5     | Max       | General   | 08:05     | 09:20             | 09:20             | 75 min |
| 6     | Simón     | General   | 08:20     | 09:40             | 09:40             | 80 min |
| 7     | Nala      | General   | 08:40     | 10:00             | 10:00             | 80 min |

* **Promedio Urgencias:** `(10 + 15 + 0) / 3 = 8.33 min` (manual = programa).
* **Promedio Generales:** `(0 + 75 + 80 + 80) / 4 = 58.75 min` (manual = programa).

**Conclusión de depuración:** No hubo discrepancias en la corrida final. (Los casos típicos que romperían esta coincidencia son consultar `generales` antes que `urgencias` en `llamarSiguiente()` —lo que metería a Max antes que a Luna a las `08:20`— o no encolar las llegadas que ocurren mientras el consultorio está ocupado —lo que retrasaría a Rocky después de las `09:00`—.)

---

### MiniReto 7: Traza de los 8 pasos en `Editor` (dos pilas)

| Paso  | Acción | Historial esperado | Pila `deshacer` (base → tope) | Pila `rehacer` (base → tope) |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Agregar A | `[A]` | `[+A]` | `[]` |
| 2 | Agregar B | `[A, B]` | `[+A, +B]` | `[]` |
| 3 | Eliminar A | `[B]` | `[+A, +B, -A@0]` | `[]` |
| 4 | Deshacer | `[A, B]` | `[+A, +B]` | `[-A@0]` |
| 5 | Deshacer | `[A]` | `[+A]` | `[-A@0, +B]` |
| 6 | Rehacer | `[A, B]` | `[+A, +B]` | `[-A@0]` |
| 7 | Agregar C | `[A, B, C]` | `[+A, +B, +C]` | `[]` *(se limpia)* |
| 8 | Rehacer | `[A, B, C]` | `[+A, +B, +C]` | `[]` *(sin efecto)* |

### Tabla resumen de estructuras (MiniReto 8 y 12)

| Estructura | Principio | Uso en Patitas | Operaciones clave y complejidad |
| :--- | :--- | :--- | :--- |
| `ListaEnlazada` | Secuencial | Historial clínico por mascota | `agregarAlInicio`/`Final` $O(1)$, `buscar`/`eliminar` $O(n)$ |
| `Cola` | FIFO | Turnos de urgencias y generales | `encolar` $O(1)$, `desencolar` $O(1)$, `verFrente` $O(1)$ |
| `Pila` | LIFO | Deshacer y rehacer en `Editor` | `apilar` $O(1)$, `desapilar` $O(1)$, `verTope` $O(1)$ |
| `Map` | Clave-valor | Índice `mascota -> ListaEnlazada` | `get` / `set` / `has` $O(1)$ promedio |
| Árbol recursivo | Jerárquico | Catálogo de servicios | Recorrido completo $O(V + E)$ |

---

## Día 3: Recursividad y cierre (v1.0)

### MiniReto 9: Caso base, reducción, combinación y pila de llamadas

* **`contarServicios(categoria)`:**
  * *Caso base:* categoría sin subcategorías (devuelve solo `categoria.servicios.length`).
  * *Reducción:* llamar `contarServicios(sub)` para cada subcategoría.
  * *Combinación:* `propios + suma de los conteos de las ramas hijas`.
* **`listarCatalogo(categoria, nivel)`:**
  * *Caso base:* sin subcategorías (solo imprime nombre y servicios locales).
  * *Reducción:* llamar con `nivel + 1` en cada subcategoría.
  * *Combinación:* salida ordenada con sangría proporcional a `nivel`.
* **`profundidad(categoria)`:**
  * *Caso base:* sin subcategorías → retorna `1`.
  * *Reducción:* calcular la profundidad de cada subcategoría.
  * *Combinación:* `1 + max(profundidades hijas)`.

**Pila de llamadas de `contarServicios` para `Cirugías`:**
1. `contarServicios(Cirugías)` → propios `0`, invoca hijas:
2. → `contarServicios(Esterilización)` → retorna `2` (`Gata` y `Perra`).
3. → `contarServicios(Limpieza dental)` → retorna `1` (`Con anestesia`).
4. `contarServicios(Cirugías)` combina `0 + 2 + 1` y retorna **`3`**.

---

### MiniReto 10: Contraste numérico de `precioPaquete` en `Cirugías`

* **Correcto (sumar toda la rama y descontar 10% una sola vez):**
  $$280.000 + 350.000 + 150.000 = 780.000 \text{ COP} \implies 780.000 \times 0{,}90 = 702.000 \text{ COP}$$
* **Incorrecto (descontar en cada subcategoría y volver a descontar en `Cirugías`):**
  $$702.000 \times 0{,}90 = 631.800 \text{ COP}$$
  Se aplica un descuento compuesto no deseado.

---

### MiniReto 11: Iterativo vs. recursivo en `ListaEnlazada`

| Operación | Versión iterativa | Versión recursiva | Decisión para el motor |
| :--- | :--- | :--- | :--- |
| Obtener tamaño | Tiempo $O(1)$, memoria $O(1)$ (`this.tamanio`) | Tiempo $O(n)$, memoria $O(n)$ (pila) | Usar **iterativa / propiedad almacenada** |
| Costo total | Tiempo $O(n)$, memoria $O(1)$ | Tiempo $O(n)$, memoria $O(n)$ (pila) | Usar **iterativa** para evitar `RangeError` |
| Buscar | Tiempo $O(n)$, memoria $O(1)$ | Tiempo $O(n)$, memoria $O(n)$ (pila) | Usar **iterativa** en historiales largos |
| Imprimir al revés | Requiere pila/arreglo auxiliar $O(n)$ | Tiempo $O(n)$, memoria $O(n)$ (pila implícita) | Recursiva es útil solo en historiales cortos |

*Con 100.000 atenciones, `tamanioRecursivo()` puede lanzar un `RangeError: Maximum call stack size exceeded` en Node.js porque cada llamada consume un marco en la pila de ejecución.*

#### ¿Por qué `imprimirAlReves()` no necesita arreglos ni pilas explícitas?
Cada llamada recursiva se apila en la **pila de llamadas (*call stack*)** del motor de JavaScript (que sigue el principio **LIFO**). Como `console.log(...)` está escrito **después** de la llamada recursiva `this.imprimirAlReves(nodo.siguiente)`, ninguna atención se imprime mientras se avanza hacia el final. Solo cuando se alcanza el caso base (`nodo === null`) la pila empieza a desapilarse en orden inverso, imprimiendo primero la atención más reciente y al final la más antigua.

---

### Decisión oficial para el motor (`ListaEnlazada`)

Para el motor de **Patitas** se deja la **versión iterativa como oficial** en las operaciones lineales principales, y la **recursiva solo para impresión inversa en historiales pequeños**:

| Operación | Versión oficial | Justificación |
| :--- | :--- | :--- |
| `obtenerTamanio()` | **Iterativa (con contador)** | Es $O(1)$ en tiempo y $O(1)$ en memoria. La versión recursiva es $O(n)$ en tiempo y memoria, y se desborda (`RangeError`) con listas grandes (ej. 100.000 nodos). |
| `costoTotal()` | **Iterativa** | Recorre la lista en $O(n)$ usando $O(1)$ de memoria extra. Evita saturar la pila de llamadas (*call stack*) si una mascota acumula miles de atenciones. |
| `buscar(condicion)` | **Iterativa** | Tiene la misma complejidad de tiempo $O(n)$ en el peor caso, pero usa $O(1)$ de memoria frente a $O(n)$ de la recursiva, además de evitar el costo de apilar un marco por cada nodo. |
| `imprimirAlReves()` | **Recursiva (con precaución)** | Aprovecha la pila de llamadas (LIFO) para invertir el orden sin crear arreglos ni pilas explícitas. Es adecuada y legible para historiales clínicos reales (decenas de atenciones), aunque en producción se reemplazaría por una pila explícita o lista doblemente enlazada si se esperan decenas de miles de registros. |

**Criterio general:** En listas enlazadas lineales (un solo camino por nodo), la iteración suele ser preferible en JavaScript porque el motor no garantiza optimización de llamadas de cola (*tail call optimization*), por lo que la recursión lineal siempre arriesga un `Maximum call stack size exceeded`. En cambio, la recursión sí brilla en estructuras ramificadas como el árbol del catálogo de servicios.


## Cierre de la bitácora — Resumen por MiniReto

| MiniReto | Qué se construyó | Estructura / enfoque elegido | Por qué se eligió |
| :--- | :--- | :--- | :--- |
| **1** | Enlaces manuales de 3 nodos para el historial de Lola y análisis de corte de cabeza | `Nodo` (enlace simple) | Permite encadenar registros sin tamaño fijo inicial; cortar `cabeza.siguiente` deja el resto inalcanzable sin otra referencia. |
| **2** | Implementación base de `ListaEnlazada` con inserciones, búsqueda, eliminación y recorrido | Lista simplemente enlazada (`cabeza`, `cola`, `tamanio`) | Inserciones en extremos y conteo en $O(1)$ manteniendo el orden cronológico de atenciones. |
| **3** | Integración de historiales por mascota en `RegistroClinico` | `Map` (o diccionario) + `ListaEnlazada` | Acceso directo al historial de cada mascota sin recorrer todas las atenciones de la clínica. |
| **4** | Implementación de `Cola` enlazada (`frente`, `final`) y pruebas de comportamiento | Cola FIFO | Garantiza el orden de llegada en $O(1)$ para `encolar` y `desencolar` sin desplazamientos de arreglo. |
| **5** | `Recepcion` con separación de turnos urgentes y generales | Dos `Cola` FIFO (`urgencias` y `generales`) | Permite priorizar emergencias en $O(1)$ sin perder el orden FIFO dentro de cada fila. |
| **6** | Simulación de la mañana del sábado, validación con cálculo manual y promedios de espera | `Recepcion` + reloj de simulación | Modela llegadas, tiempos de atención de 20 min y prioridad de urgencias de forma reproducible. |
| **7** | Implementación de `Pila` enlazada (`tope`) y `Editor` con `deshacer` y `rehacer` | Dos `Pila` LIFO | Revertir y reaplicar la última acción exige acceso LIFO en $O(1)$, limpiando `rehacer` ante una nueva edición. |
| **8** | Simulación completa con corrección de error vía `Editor`, reporte final y validación de sala vacía | `Recepcion` + `RegistroClinico` + `Editor` | Integra el flujo extremo a extremo y evita excepciones cuando no hay turnos pendientes. |
| **9** | Modelado jerárquico del catálogo de servicios de Patitas | Árbol recursivo (categorías y servicios) | Representa de forma natural subcategorías anidadas y precios por nivel. |
| **10** | Consultas `buscarServicio`, `rutaDeServicio`, `precioPaquete` y `serviciosEnRango` | Recorrido recursivo en árbol con descuento único al final | Facilita búsquedas en profundidad y rutas completas; separar el descuento evita rebajas compuestas. |
| **11** | Métodos recursivos en `ListaEnlazada`, prueba de 100.000 nodos y tabla comparativa | Iteración oficial / recursión limitada a `imprimirAlReves` | Evita desbordamientos de pila (*call stack*) en listas largas; la recursión se reserva para el árbol y la impresión inversa acotada. |
| **12** | Reorganización modular, `README.md` final del producto y cierre de bitácora | Arquitectura por capas (`estructuras/`, `dominio/`, `simulacion.js`) | Separa responsabilidades y deja el repositorio listo para demostración, pruebas y entrega. |

### Conclusión general
En **Patitas**, la elección de estructura siguió el acceso real de cada dominio: **colas FIFO** para turnos, **pilas LIFO** para deshacer/rehacer, **listas enlazadas** para historiales secuenciales y **árboles recursivos** para el catálogo jerárquico, reservando la iteración en listas lineales para proteger la memoria de la pila de llamadas.