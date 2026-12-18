En este primer reto voy a representar las atenciones de Lola usando nodos enlazados, cada nodo guardará los datos de una atención y una referencia a la siguiente. cómo se conectan y recorren los nodos, y qué pasa con el historial cuando se pierde uno de esos enlaces es lo que vamos a verificar en este espacio.
*con esta formula podemos verificar que: 

const cabeza = nodo1;
let actual = cabeza;
while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
};
Actual es una variable que señala el nodo que estás mirando en este momento.
actual !== null significa “mientras actual señale un nodo”. Cuando llegue al final de la lista, actual será null y el ciclo terminará.
actual.dato es la atención guardada en ese nodo. console.log(...) la imprime.
actual = actual.siguiente avanza al próximo nodo. Sin esta línea, actual nunca cambiaría y el ciclo se repetiría indefinidamente.
Luego en la siguiente formula tenemos un recorrido que en la cabeza  empieza y va sumando el costo de cada atencion hasta llegar al final de la lista:

let total = 0;
actual = cabeza;
while (actual !== null) {
    total = total + actual.dato.costo;
    actual = actual.siguiente;
}
Asi se veria un diagrama de flujo 

Antes de perder el enlace:

cabeza
  |
  v
[nodo1: vacunación] -> [nodo2: control de peso] -> [nodo3: limpieza dental] -> null
Al ejecutarlo me muestra todos los nodos uno tras el otro ademas de sumar el total de las atenciones;

Después de perder el enlace: 

cabeza
  |
  v
[nodo1: vacunación] -> null

si reasignamos el valor de null en la conexion de nodos en la primera linea se podra comprobar que el programa solo arroja hasta el nodo1 mostrando sus datos pero sin poder avanzar al siguiente nodo aunque sigan existiendo. si reestableces los valores podras notar que la cadena sde vuelve a recuperar 

Dibuja antes de Programar

|Operación	            |   Lista antes	            |                Lista después       |
|Agregar al final, vacía| cabeza: null, cola: null	| cabeza → [A] → null, cola → [A]    |
|Agregar al final,un nodo| 	[A] → null	            |  [A] → [B] → null                  |
|Agregar al final, varios|	[A] → [B] → [C] → null  |	[A] → [B] → [C] → [D] → null     |
|Agregar al inicio, vacía|	cabeza: null, cola: null|	cabeza → [A] → null, cola → [A]  |
|Agregar al inicio,un nodo|	[A] → null              |[B] → [A] → null                    |
|Agregar al inicio, varios|	[A] → [B] → [C] → null	| [D] → [A] → [B] → [C] → null       |
Qué requisito atiende: hacer los diagramas antes de programar y razonar cómo cambian las referencias en listas vacías, de un nodo y de varios nodos

Reto 2: Lista enlazada con cabeza y cola

Antes de programar dibujé cómo cambian las referencias al agregar nodos.

Agregar al final, lista vacía:
cabeza y cola: null
Después: cabeza -> [A] -> null
        cola ------^

Agregar al final, un nodo:
Antes: cabeza -> [A] <- cola
Después: cabeza -> [A] -> [B] -> null
                      cola -> [B]

Agregar al final, varios nodos:
Antes: cabeza -> [A] -> [B] -> [C] -> null
                              cola -> [C]
Después: cabeza -> [A] -> [B] -> [C] -> [D] -> null
                                      cola -> [D]

Agregar al inicio, lista vacía:
cabeza y cola: null
Después: cabeza -> [A] -> null
        cola ------^

Agregar al inicio, un nodo:
Antes: cabeza y cola -> [A] -> null
Después: cabeza -> [B] -> [A] -> null
                    cola ------^

Agregar al inicio, varios nodos:
Antes: cabeza -> [A] -> [B] -> [C] -> null
                              cola -> [C]
Después: cabeza -> [D] -> [A] -> [B] -> [C] -> null
                                            cola -> [C]

La clase guarda cabeza, cola y tamanio. Al insertar en una lista vacía, cabeza y cola apuntan al mismo nodo. Al insertar al final, conecto el nodo anterior con el nuevo y actualizo cola. Al insertar al inicio, el nodo nuevo apunta a la cabeza anterior y luego actualizo cabeza.

Complejidad de los métodos:
- agregarAlFinal: O(1), porque uso la referencia cola y no recorro los nodos.
- agregarAlInicio: O(1), porque solo cambio unas referencias.
- recorrer: O(n), porque visita cada nodo.
- aArreglo: O(n), porque recorre la lista para copiar los datos.
- estaVacia: O(1), porque consulta el tamaño.
- obtenerTamanio: O(1), porque devuelve el tamaño guardado.

Probé insertar al inicio y al final en una lista vacía, con un nodo y con varios nodos. Las pruebas verifican el orden, cabeza, cola y tamanio.

Reto 3: búsqueda, inserción y eliminación

Antes de programar, dibujé cómo se actualizan los enlaces al eliminar:

Eliminar la cabeza:
Antes: cabeza -> [A] -> [B] -> [C] -> null
Después: cabeza ------> [B] -> [C] -> null

Eliminar un nodo intermedio:
Antes: cabeza -> [A] -> [B] -> [C] -> null
Después: cabeza -> [A] ------> [C] -> null

Eliminar la cola:
Antes: cabeza -> [A] -> [B] -> [C] -> null, cola -> [C]
Después: cabeza -> [A] -> [B] -> null, cola -> [B]

`buscar(condicion)` recorre desde la cabeza y devuelve el primer dato que cumple la condición; si llega a `null`, devuelve `null`. `insertarDespuesDe(condicion, dato)` enlaza el nuevo nodo entre el encontrado y su siguiente; si el encontrado era la cola, actualiza la cola. Devuelve `true` si insertó y `false` si no encontró coincidencia. `eliminar(condicion)` mantiene `anterior` y `actual`: conecta el anterior con el siguiente, o mueve cabeza si elimina el primer nodo. Si elimina la cola, mueve cola al anterior. Devuelve el dato eliminado o `null` si no existe.

Complejidad:
- `buscar`: O(n), puede recorrer todos los nodos.
- `insertarDespuesDe`: O(n) para localizar el nodo; el cambio de enlaces es O(1).
- `eliminar`: O(n) para localizar el dato; el cambio de enlaces es O(1). Eliminar la cola de una lista simplemente enlazada requiere recorrerla para encontrar el nodo anterior, porque cada nodo solo apunta hacia adelante.

Las pruebas cubren lista vacía, único nodo, cabeza, nodo intermedio, cola, dato inexistente e inserción después de la cola. Después de cada operación verifico el orden, cabeza, cola, `cola.siguiente`, tamaño y estado vacío.

Reto 4: registro clínico de varias mascotas

`RegistroClinico` guarda un `Map` donde cada nombre de mascota apunta a su propia `ListaEnlazada`. `registrarAtencion` crea la lista cuando la mascota aparece por primera vez y agrega cada atención al final. El reporte recorre las mascotas y cada lista para mostrar atenciones, cantidad y costo total; busca la vacunación con `buscar`. Con los datos cargados, cada mascota tiene cero o una vacunación registrada, por lo que `buscar` obtiene la única coincidencia o devuelve `null`.

Resultados comprobados:

| Mascota | Atenciones | Costo total | Vacunación registrada |
|---|---:|---:|---|
| Lola (gata) | 3 | $275.000 | 02/02 |
| Toby (perro) | 3 | $265.000 | 05/04 |
| Mía (gata) | 2 | $280.000 | Sin registro |

Comparación de complejidad entre lista enlazada y arreglo:

| Operación | Lista enlazada | Arreglo | Motivo |
|---|---|---|---|
| Agregar al final | O(1) | O(1) amortizado | La lista usa su referencia a cola; el arreglo usa `push`. |
| Agregar al inicio | O(1) | O(n) | La lista cambia cabeza; el arreglo desplaza los demás elementos. |
| Acceder a la atención k | O(n) | O(1) | La lista recorre enlaces; el arreglo accede por índice. |
| Buscar una atención | O(n) | O(n) | En ambas estructuras se puede revisar cada elemento. |
| Eliminar la primera | O(1) | O(n) | La lista mueve cabeza; el arreglo desplaza los elementos restantes. |

La tabla considera que la lista conserva cabeza y cola, y que “eliminar la primera” significa quitar la atención en la cabeza o posición cero. Si se elimina por una condición, primero hay que buscarla, por lo que esa operación completa es O(n) en ambas estructuras.
 Ejemplo de como encolar:

frente                         final
  |                              |
  v                              v
[Lola] -> [Toby] -> [Mía] -> null
Despues de desencolar una vez:
frente              final
  |                   |
  v                   v
[Toby] -> [Mía] -> null

Reto 5: Cola FIFO

La cola atiende primero a quien llegó primero. Para comprobar la diferencia con un arreglo, medí el encolado y el desencolado de 100.000 elementos en ambas estructuras. En mi computador obtuve estos tiempos:

| Implementación | Encolar 100.000 turnos | Desencolar 100.000 turnos |
|---|---:|---:|
| Cola enlazada | 7.959 ms | 2.256 ms |
| Arreglo con `push` y `shift` | 7.65 ms | 14.635 s |

Los tiempos de encolado fueron parecidos en esta ejecución. La diferencia se nota al desencolar: la cola enlazada tardó 2.256 ms, mientras que el arreglo tardó 14.635 segundos.

Complejidad de las operaciones:
- `encolar` en la cola enlazada: O(1), porque conecta el nuevo nodo usando la referencia `final`, sin recorrer la cola.
- `desencolar` en la cola enlazada: O(1), porque mueve `frente` al siguiente nodo.
- `push` en un arreglo: O(1) amortizado, porque agrega el elemento al final; ocasionalmente el arreglo puede necesitar ampliar su espacio.
- `shift` en un arreglo: O(n), porque debe desplazar los elementos restantes para que el primero quede en la posición cero.

Al desencolar repetidamente todos los elementos del arreglo, el trabajo total puede crecer como O(n²): cada `shift` mueve los elementos que siguen. La cola enlazada solo cambia referencias en cada operación, así que encolar y desencolar los 100.000 turnos juntos crece como O(n). Los tiempos pueden variar según el computador y la ejecución; estos son los resultados que obtuve en esta prueba.

Reto 6: recepción con prioridad

La recepción mantiene una cola para urgencias y otra para consultas generales. Cuando el consultorio queda libre, primero revisa la cola de urgencias; si está vacía, llama a la siguiente consulta general. Las dos colas conservan el orden FIFO de su tipo.

Para simular el tiempo convertí cada hora a minutos con la fórmula `hora * 60 + minuto`. Por ejemplo, 8:10 equivale a `8 * 60 + 10 = 490` minutos. La espera es `hora de inicio - hora de llegada`, y el fin de cada consulta es `hora de inicio + 20` minutos. Si una llegada coincide con el fin de una consulta, la registro antes de elegir al siguiente paciente.

Traza manual:

| Orden | Mascota | Tipo | Llegada | Inicio | Fin | Espera |
|---:|---|---|---|---|---|---:|
| 1 | Toby | General | 8:00 | 8:00 | 8:20 | 0 min |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 8:40 | 10 min |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 9:00 | 15 min |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 9:20 | 0 min |
| 5 | Max | General | 8:05 | 9:20 | 9:40 | 75 min |
| 6 | Simón | General | 8:20 | 9:40 | 10:00 | 80 min |
| 7 | Nala | General | 8:40 | 10:00 | 10:20 | 80 min |

El promedio se calcula como suma de esperas dividida por cantidad de pacientes. En urgencias: `(10 + 15 + 0) / 3 = 8,33` minutos. En consultas generales: `(0 + 75 + 80 + 80) / 4 = 58,75` minutos. La prueba `node pruebas/simulacion.js` coincide con esta tabla; ninguna atención empieza antes de la llegada y una general no desplaza una urgencia que ya está esperando.

Reto 7: pila y deshacer/rehacer

La pila usa nodos y una referencia `tope`. `apilar` conecta el nuevo nodo encima del tope y `desapilar` mueve el tope a su siguiente nodo; por eso ambas operaciones son O(1). El editor guarda acciones con su tipo, mascota, atención y, al eliminar, la atención anterior para poder restaurarla en el mismo lugar. Una acción nueva vacía la pila de rehacer.

En la tabla, las pilas se muestran de abajo hacia arriba; el elemento de la derecha es el tope.

| Paso | Operación | Historial | Deshacer | Rehacer |
|---:|---|---|---|---|
| 1 | Agregar A | A | agregar A | vacío |
| 2 | Agregar B | A, B | agregar A; agregar B | vacío |
| 3 | Eliminar A | B | agregar A; agregar B; eliminar A | vacío |
| 4 | Deshacer | A, B | agregar A; agregar B | eliminar A |
| 5 | Deshacer | A | agregar A | eliminar A; agregar B |
| 6 | Rehacer | A, B | agregar A; agregar B | eliminar A |
| 7 | Agregar C | A, B, C | agregar A; agregar B; agregar C | vacío |
| 8 | Rehacer | A, B, C | agregar A; agregar B; agregar C | vacío |

En el paso 7 la acción nueva invalida rehacer; por eso el paso 8 devuelve `false` y no cambia el historial. Deshacer y rehacer con sus pilas vacías también devuelven `false` sin lanzar errores. La prueba verifica además que deshacer una eliminación intermedia restaura el orden original.

Reto 8: recepción completa

Al terminar cada consulta, el turno se registra en el historial correcto por medio de `Editor`. Para demostrar la corrección, la atención de Toby se agrega primero por error al historial de Max; `deshacer` elimina ese registro y luego se agrega la atención bajo Toby. Al finalizar quedan siete atenciones, una en el historial de cada mascota atendida, y no queda la entrada errónea de Max.

Los datos del ejercicio no indican tutor, veterinario ni costo. Los guardo como no informados (`null`) y el reporte los muestra como “No informado”; no asigné valores ficticios. Después de vaciar la sala también llamé a `llamarSiguiente()`: devuelve `null` y el reporte indica que no quedan turnos.

| Estructura | Principio | Uso en Patitas | Complejidad principal |
|---|---|---|---|
| Nodo | Enlace secuencial | Guarda un dato y referencia al siguiente | Leer o actualizar el enlace: O(1) |
| Lista enlazada | Secuencial | Historial de atenciones por mascota | Agregar al final O(1); buscar o eliminar por condición O(n) |
| Cola | FIFO | Espera de urgencias y consultas generales | Encolar y desencolar O(1) |
| Pila | LIFO | Acciones de deshacer y rehacer | Apilar, desapilar y vaciar O(1) |
| Map de RegistroClinico | Clave-valor | Encuentra el historial por nombre de mascota | Consulta promedio O(1) |
| Recepcion | Prioridad entre colas FIFO | Elige urgencias antes que generales | Registrar llegada y llamar al siguiente O(1) |
| Editor | Dos pilas de acciones | Revierte y reaplica cambios del historial | Agregar O(1); eliminar, deshacer o rehacer O(n) en el peor caso por la lista |
| Simulación | Eventos en orden temporal | Recorre llegadas y fines de consulta | O(n) eventos para n turnos con las colas enlazadas |