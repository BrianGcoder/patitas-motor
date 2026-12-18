# Motor Patitas v1.0

Motor de demostración para gestionar historiales clínicos de mascotas, turnos prioritarios, correcciones con deshacer/rehacer y un catálogo jerárquico de servicios. Está construido con Node.js y módulos CommonJS; no requiere paquetes externos.

## Ejecutar

Desde la raíz del proyecto:

```bash
node demo.js
node pruebas/todo.js
```

Pruebas detalladas de recursión y medición:

```bash
node pruebas/catalogo.js
node pruebas/lista-recursiva.js
node pruebas/cola.js
```

`pruebas/cola.js` compara el tiempo de `Cola` con `Array.push()` y `Array.shift()` para 100.000 elementos. El tiempo de `shift()` puede variar bastante según el equipo y la ejecución.

## Organización

- `src/estructuras/`: `Nodo`, `ListaEnlazada`, `Cola` y `Pila`.
- `src/dominio/`: `RegistroClinico`, `Recepcion`, `Editor`, datos clínicos y catálogo.
- `src/simulacion.js`: eventos de llegada/fin de consulta, tiempos de espera y registro de atenciones.
- `src/reporte.js`: reporte de los historiales clínicos de Lola, Toby y Mía.
- `demo.js`: demostración integrada del catálogo, recepción, corrección, historiales y paquete.
- `pruebas/`: pruebas individuales y suite final `todo.js`.
- `bitacora.md`: diagramas, trazas, predicciones, mediciones y decisiones de diseño.

La demostración calcula esperas con la política de urgencias primero, registra una corrección con el editor y muestra rutas y precios del catálogo. Tutor, veterinario y costo aparecen como “No informado” cuando el conjunto de turnos no incluye esos datos.

## Complejidades

| Estructura/operación | Tiempo | Memoria auxiliar | Uso |
|---|---:|---:|---|
| Nodo: leer o cambiar `siguiente` | O(1) | O(1) | Enlaza elementos. |
| Lista: agregar al inicio/final | O(1) | O(1) | Historiales por mascota. |
| Lista: buscar/eliminar por condición | O(n) | O(1) iterativa | Localiza una atención. |
| Lista: tamaño/costo/búsqueda recursivos | O(n) | O(n) | Demuestra recursión; puede agotar la pila. |
| Lista: imprimir al revés recursivamente | O(n) | O(n) | Usa la pila de llamadas para invertir el orden. |
| Cola: encolar/desencolar/ver frente | O(1) | O(1) | Turnos FIFO. |
| Pila: apilar/desapilar/ver tope/vaciar | O(1) | O(1) | Acciones LIFO de edición. |
| Registro: buscar historial en `Map` | O(1) promedio | O(1) | Indexa por mascota. |
| Recepción: registrar/llamar | O(1) | O(1) | Selecciona la siguiente cola prioritaria. |
| Editor: agregar | O(1) | O(1) por acción | Guarda acciones reversibles. |
| Editor: eliminar/deshacer/rehacer | O(n) peor caso | O(1) por acción | Actualiza una lista enlazada. |
| Catálogo: contar/listar/profundidad | O(n) | O(h) pila recursiva | Recorre categorías y servicios. |
| Catálogo: búsqueda/ruta/rango/paquete | O(n) | O(h) pila recursiva | Consulta el árbol del catálogo. |
| Simulación de n turnos ordenados | O(n) | O(n) resultados/colas | Procesa eventos de llegada y fin. |

En la tabla, `n` es la cantidad de elementos recorridos y `h` la profundidad máxima del catálogo o lista recursiva.