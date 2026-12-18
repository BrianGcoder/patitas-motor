const assert = require("node:assert/strict");
const Editor = require("../src/dominio/Editor");
const Pila = require("../src/estructuras/Pila");

const pila = new Pila();
assert.strictEqual(pila.desapilar(), null);
assert.strictEqual(pila.verTope(), null);
pila.apilar("A");
pila.apilar("B");
assert.strictEqual(pila.verTope(), "B");
assert.strictEqual(pila.tamanio(), 2);
assert.strictEqual(pila.desapilar(), "B");
assert.strictEqual(pila.desapilar(), "A");
assert.strictEqual(pila.estaVacia(), true);

const editor = new Editor();
assert.strictEqual(editor.deshacer(), false);
assert.strictEqual(editor.rehacer(), false);
const atencionA = { id: "A", motivo: "Vacunación" };
const atencionB = { id: "B", motivo: "Control" };
const atencionC = { id: "C", motivo: "Revisión" };
const historialActual = () => editor.registroClinico.obtenerHistorial("Lola")?.aArreglo() ?? [];

editor.agregar("Lola", atencionA);
assert.deepStrictEqual(historialActual(), [atencionA]);
assert.strictEqual(editor.pilaDeshacer.tamanio(), 1);
assert.strictEqual(editor.pilaRehacer.tamanio(), 0);

editor.agregar("Lola", atencionB);
assert.deepStrictEqual(historialActual(), [atencionA, atencionB]);

assert.strictEqual(editor.eliminar("Lola", dato => dato.id === "A"), atencionA);
assert.deepStrictEqual(historialActual(), [atencionB]);

assert.strictEqual(editor.deshacer(), true);
assert.deepStrictEqual(historialActual(), [atencionA, atencionB]);

assert.strictEqual(editor.deshacer(), true);
assert.deepStrictEqual(historialActual(), [atencionA]);

assert.strictEqual(editor.rehacer(), true);
assert.deepStrictEqual(historialActual(), [atencionA, atencionB]);

editor.agregar("Lola", atencionC);
assert.deepStrictEqual(historialActual(), [atencionA, atencionB, atencionC]);
assert.strictEqual(editor.pilaRehacer.tamanio(), 0);
assert.strictEqual(editor.rehacer(), false);
assert.deepStrictEqual(historialActual(), [atencionA, atencionB, atencionC]);

assert.strictEqual(editor.deshacer(), true);
assert.deepStrictEqual(historialActual(), [atencionA, atencionB]);
assert.strictEqual(editor.eliminar("Lola", dato => dato.id === "missing"), null);

const editorPosicion = new Editor();
const atencionD = { id: "D" };
const atencionE = { id: "E" };
const atencionF = { id: "F" };
editorPosicion.agregar("Toby", atencionD);
editorPosicion.agregar("Toby", atencionE);
editorPosicion.agregar("Toby", atencionF);
assert.strictEqual(editorPosicion.eliminar("Toby", dato => dato.id === "E"), atencionE);
assert.deepStrictEqual(
	editorPosicion.registroClinico.obtenerHistorial("Toby").aArreglo(),
	[atencionD, atencionF]
);
assert.strictEqual(editorPosicion.deshacer(), true);
assert.deepStrictEqual(
	editorPosicion.registroClinico.obtenerHistorial("Toby").aArreglo(),
	[atencionD, atencionE, atencionF]
);
assert.strictEqual(editorPosicion.rehacer(), true);
assert.deepStrictEqual(
	editorPosicion.registroClinico.obtenerHistorial("Toby").aArreglo(),
	[atencionD, atencionF]
);

console.log("OK: pila LIFO y secuencia de deshacer/rehacer");