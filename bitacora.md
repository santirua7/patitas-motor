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