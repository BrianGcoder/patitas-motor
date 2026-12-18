# Guía de implementación: MiniRetos 9–12

## Qué construye cada parte

- `src/dominio/catalogo.js` contiene categorías anidadas. Las funciones recursivas cuentan servicios, imprimen jerarquía, calculan profundidad, encuentran servicios y rutas, suman paquetes y filtran precios. La auxiliar de precios suma sin descuentos; `precioPaquete` aplica el 10 % una sola vez.
- `src/estructuras/ListaEnlazada.js` conserva las operaciones iterativas y añade tamaño, costo, búsqueda e impresión inversa recursivos. Los métodos recursivos ilustran la pila de llamadas; las versiones iterativas quedan recomendadas para historiales grandes.
- `demo.js` reúne catálogo, simulación, corrección con deshacer/rehacer, historiales y consulta de precio/ruta del paquete.
- `pruebas/todo.js` ejecuta verificaciones de estructuras y dominio, reporta `OK` o `FALLA` y usa el código de salida para señalar fallos.

## Comandos

Desde la raíz:

```bash
node pruebas/catalogo.js
node pruebas/lista-recursiva.js
node pruebas/todo.js
node demo.js
```

`node pruebas/lista-recursiva.js` construye 100.000 nodos y captura el `RangeError` esperado de la recursión profunda. La prueba continúa y termina mostrando `OK`.

## Resultados importantes

- Catálogo original: 9 servicios y profundidad 3. La prueba agrega Oftalmología y verifica 10 servicios y profundidad 4.
- Paquete “Cirugías”: $780.000 antes del descuento y $702.000 después de aplicar el 10 % una sola vez.
- Rango $80.000–$150.000: cinco servicios del catálogo original; seis después de añadir el examen ocular.
- Historial recursivo: coincide con la versión iterativa en Lola, Toby y Mía; con 100.000 nodos la recursión excede la pila de llamadas de Node.js.

No se crearon commits en esta implementación. Para la entrega, revisa `git status`, crea los commits de los retos y publica v1.0; la verificación desde un clon limpio solo se puede hacer después del push.