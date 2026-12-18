const assert = require("node:assert/strict");
const Recepcion = require("../src/dominio/Recepcion");

const recepcion = new Recepcion();
assert.strictEqual(recepcion.llamarSiguiente(), null);

const turnos = [
    { mascota: "Toby", tipo: "General" },
    { mascota: "Max", tipo: "General" },
    { mascota: "Luna", tipo: "Urgencia" },
    { mascota: "Simón", tipo: "General" },
    { mascota: "Kira", tipo: "Urgencia" }
];

for (const turno of turnos) {
    recepcion.registrarLlegada(turno);
}

assert.deepStrictEqual(
    turnos.map(() => recepcion.llamarSiguiente().mascota),
    ["Luna", "Kira", "Toby", "Max", "Simón"]
);
assert.strictEqual(recepcion.llamarSiguiente(), null);
assert.throws(
    () => recepcion.registrarLlegada({ mascota: "Nala", tipo: "Especial" }),
    /Tipo de turno desconocido/
);

console.log("OK: prioridad de urgencias, FIFO y sala vacía");