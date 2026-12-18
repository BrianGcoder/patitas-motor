const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
//* assert es un modulo para verificar y hacer comparaciones y segun el parametro tu elijes que tipo de funciones va tener 
function verificar(lista, esperados, caso) {
    assert.deepStrictEqual(
        lista.aArreglo(),
        esperados,
        `${caso}: el orden de los datos no coincide`
    );

    assert.strictEqual(
        lista.cabeza.dato,
        esperados[0],
        `${caso}: cabeza no es el primer dato`
    );

    assert.strictEqual(
        lista.cola.dato,
        esperados[esperados.length - 1],
        `${caso}: cola no es el último dato`
    );

    assert.strictEqual(
        lista.tamanio,
        esperados.length,
        `${caso}: tamanio no coincide`
    );

    if (esperados.length === 1) {
        assert.strictEqual(
            lista.cabeza,
            lista.cola,
            `${caso}: cabeza y cola deben apuntar al mismo nodo`
        );
    }

    console.log(`OK: ${caso}`);
}

// 1 Agregar al final de una lista vacía
const finalVacia = new ListaEnlazada();
assert.strictEqual(finalVacia.estaVacia(), true);
finalVacia.agregarAlFinal("A");
verificar(finalVacia, ["A"], "final en lista vacía");

// 2 Agregar al final de una lista con un nodo
const finalUnNodo = new ListaEnlazada();
finalUnNodo.agregarAlFinal("A");
verificar(finalUnNodo, ["A"], "preparación: un nodo");
finalUnNodo.agregarAlFinal("B");
verificar(finalUnNodo, ["A", "B"], "final en lista con un nodo");

// 3 Agregar al final de una lista con varios nodos
const finalVarios = new ListaEnlazada();
finalVarios.agregarAlFinal("A");
verificar(finalVarios, ["A"], "preparación final: A");
finalVarios.agregarAlFinal("B");
verificar(finalVarios, ["A", "B"], "preparación final: A, B");
finalVarios.agregarAlFinal("C");
verificar(finalVarios, ["A", "B", "C"], "preparación final: A, B, C");
finalVarios.agregarAlFinal("D");
verificar(finalVarios, ["A", "B", "C", "D"], "final en lista con varios nodos");

// 4 Agregar al inicio de una lista vacía
const inicioVacia = new ListaEnlazada();
assert.strictEqual(inicioVacia.estaVacia(), true);
inicioVacia.agregarAlInicio("A");
verificar(inicioVacia, ["A"], "inicio en lista vacía");

// 5 Agregar al inicio de una lista con un nodo
const inicioUnNodo = new ListaEnlazada();
inicioUnNodo.agregarAlInicio("A");
verificar(inicioUnNodo, ["A"], "preparación: un nodo");
inicioUnNodo.agregarAlInicio("B");
verificar(inicioUnNodo, ["B", "A"], "inicio en lista con un nodo");

// 6 Agregar al inicio de una lista con varios nodos
const inicioVarios = new ListaEnlazada();
inicioVarios.agregarAlFinal("A");
verificar(inicioVarios, ["A"], "preparación inicio: A");
inicioVarios.agregarAlFinal("B");
verificar(inicioVarios, ["A", "B"], "preparación inicio: A, B");
inicioVarios.agregarAlFinal("C");
verificar(inicioVarios, ["A", "B", "C"], "preparación inicio: A, B, C");
inicioVarios.agregarAlInicio("D");
verificar(inicioVarios, ["D", "A", "B", "C"], "inicio en lista con varios nodos");

function verificarEstado(lista, esperados, caso) {
    assert.deepStrictEqual(lista.aArreglo(), esperados, `${caso}: datos incorrectos`);
    assert.strictEqual(lista.tamanio, esperados.length, `${caso}: tamanio incorrecto`);
    assert.strictEqual(lista.estaVacia(), esperados.length === 0, `${caso}: estado vacío incorrecto`);

    if (esperados.length === 0) {
        assert.strictEqual(lista.cabeza, null, `${caso}: cabeza debe ser null`);
        assert.strictEqual(lista.cola, null, `${caso}: cola debe ser null`);
    } else {
        assert.strictEqual(lista.cabeza.dato, esperados[0], `${caso}: cabeza incorrecta`);
        assert.strictEqual(lista.cola.dato, esperados[esperados.length - 1], `${caso}: cola incorrecta`);
        assert.strictEqual(lista.cola.siguiente, null, `${caso}: cola debe terminar en null`);
    }
    console.log(`OK: ${caso}`);
}

const condicionValor = valor => dato => dato === valor;

const eliminarVacia = new ListaEnlazada();
assert.strictEqual(eliminarVacia.eliminar(condicionValor("A")), null);
verificarEstado(eliminarVacia, [], "eliminar en lista vacía");

const eliminarUnico = new ListaEnlazada();
eliminarUnico.agregarAlFinal("A");
assert.strictEqual(eliminarUnico.eliminar(condicionValor("A")), "A");
verificarEstado(eliminarUnico, [], "eliminar único nodo");

const eliminarCabeza = new ListaEnlazada();
["A", "B", "C"].forEach(dato => eliminarCabeza.agregarAlFinal(dato));
assert.strictEqual(eliminarCabeza.eliminar(condicionValor("A")), "A");
verificarEstado(eliminarCabeza, ["B", "C"], "eliminar cabeza");

const eliminarIntermedio = new ListaEnlazada();
["A", "B", "C"].forEach(dato => eliminarIntermedio.agregarAlFinal(dato));
assert.strictEqual(eliminarIntermedio.eliminar(condicionValor("B")), "B");
verificarEstado(eliminarIntermedio, ["A", "C"], "eliminar nodo intermedio");

const eliminarCola = new ListaEnlazada();
["A", "B", "C"].forEach(dato => eliminarCola.agregarAlFinal(dato));
assert.strictEqual(eliminarCola.eliminar(condicionValor("C")), "C");
verificarEstado(eliminarCola, ["A", "B"], "eliminar cola");

const sinCoincidencia = new ListaEnlazada();
["A", "B"].forEach(dato => sinCoincidencia.agregarAlFinal(dato));
assert.strictEqual(sinCoincidencia.buscar(condicionValor("X")), null);
assert.strictEqual(sinCoincidencia.eliminar(condicionValor("X")), null);
verificarEstado(sinCoincidencia, ["A", "B"], "buscar y eliminar dato inexistente");

const insertarDespuesCola = new ListaEnlazada();
["A", "B"].forEach(dato => insertarDespuesCola.agregarAlFinal(dato));
assert.strictEqual(insertarDespuesCola.insertarDespuesDe(condicionValor("B"), "C"), true);
verificarEstado(insertarDespuesCola, ["A", "B", "C"], "insertar después de cola");
assert.strictEqual(insertarDespuesCola.insertarDespuesDe(condicionValor("X"), "D"), false);
verificarEstado(insertarDespuesCola, ["A", "B", "C"], "insertar sin coincidencia");