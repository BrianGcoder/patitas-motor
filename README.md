# Patitas Motor

Motor sencillo para registrar y consultar historiales clínicos de mascotas. Usa nodos enlazados dentro de una lista con referencias a cabeza y cola, y un `Map` para asociar cada mascota con su historial.

## Ejecutar

Desde la carpeta del proyecto:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/registro.js
node pruebas/cola.js
node pruebas/recepcion.js
node pruebas/editor.js
node pruebas/simulacion.js
node src/reporte.js
node src/simulacion.js
```

## Qué contiene

- `src/Nodo.js`: nodo con el dato de una atención y el enlace siguiente.
- `src/ListaEnlazada.js`: inserción, recorrido, búsqueda, inserción después de un nodo y eliminación.
- `src/RegistroClinico.js`: historial enlazado por mascota.
- `src/datosClinicos.js`: atenciones de Lola, Toby y Mía.
- `src/reporte.js`: historiales, cantidad de atenciones, costo total y última vacunación registrada.
- `src/Cola.js`: cola FIFO enlazada para turnos.
- `src/Recepcion.js`: prioridad de urgencias sobre consultas generales.
- `src/Pila.js` y `src/Editor.js`: pila de acciones y deshacer/rehacer.
- `src/simulacion.js`: simulación de llegadas, atención, esperas, registro clínico y corrección de un error.

El reporte responde cuántas atenciones tiene cada mascota, cuánto suman sus costos y cuándo fue su vacunación registrada más reciente.
La simulación muestra el orden de atención, las horas de inicio y fin, las esperas, sus promedios y los historiales resultantes. Los datos no proporcionados para tutor, veterinario o costo aparecen como no informados.