const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/ListaEnlazada");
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