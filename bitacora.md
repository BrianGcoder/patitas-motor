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

Después de perder el enlace: 

cabeza
  |
  v
[nodo1: vacunación] -> null

//*.. Cada nodo contiene una atención y una referencia al nodo siguiente. Para recorrer el historial, comienzo en cabeza y sigo esas referencias hasta llegar a null. Al cambiar el siguiente del primer nodo a null, el recorrido ya no puede llegar a las otras atenciones. Los nodos siguen existiendo, pero quedaron fuera de la cadena accesible desde cabeza

Los nodos 2 y 3 todavía existen, pero ya no se pueden alcanzar
recorriendo desde cabeza porque nodo1.siguiente ahora es null.

