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