# Patitas Motor

Motor sencillo para registrar y consultar historiales clínicos de mascotas. Usa nodos enlazados dentro de una lista con referencias a cabeza y cola, y un `Map` para asociar cada mascota con su historial.

## Ejecutar

Desde la carpeta del proyecto:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/registro.js
node src/reporte.js
```

## Qué contiene

- `src/Nodo.js`: nodo con el dato de una atención y el enlace siguiente.
- `src/ListaEnlazada.js`: inserción, recorrido, búsqueda, inserción después de un nodo y eliminación.
- `src/RegistroClinico.js`: historial enlazado por mascota.
- `src/datosClinicos.js`: atenciones de Lola, Toby y Mía.
- `src/reporte.js`: historiales, cantidad de atenciones, costo total y última vacunación registrada.

El reporte responde cuántas atenciones tiene cada mascota, cuánto suman sus costos y cuándo fue su vacunación registrada más reciente.