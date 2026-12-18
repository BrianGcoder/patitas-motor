const assert = require("node:assert/strict");
const Cola = require("../src/estructuras/Cola");

const turnos = [
    { mascota: "Lola", tutor: "Ana", horaLlegada: "08:00", motivo: "Control" },
    { mascota: "Toby", tutor: "Luis", horaLlegada: "08:05", motivo: "Vacuna" },
    { mascota: "Mía", tutor: "Eva", horaLlegada: "08:10", motivo: "Revisión" },
    { mascota: "Max", tutor: "Tomás", horaLlegada: "08:15", motivo: "Piel" },
    { mascota: "Kira", tutor: "Sara", horaLlegada: "08:20", motivo: "Herida" }
];

const cola = new Cola();

assert.equal(cola.estaVacia(), true);
assert.equal(cola.desencolar(), null);

for (const turno of turnos) {
    cola.encolar(turno);
}

assert.equal(cola.tamanio(), 5);
assert.deepEqual(cola.verFrente(), turnos[0]);

for (const turno of turnos) {
    assert.deepEqual(cola.desencolar(), turno);
}

assert.equal(cola.estaVacia(), true);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);

const datosMedicion = [];
for (let i = 0; i < 100_000; i++) {
    datosMedicion.push({ id: i });
}

const colaMedicion = new Cola();

console.time("Cola: encolar");
for (const dato of datosMedicion) {
    colaMedicion.encolar(dato);
}
console.timeEnd("Cola: encolar");

console.time("Cola: desencolar");
while (!colaMedicion.estaVacia()) {
    colaMedicion.desencolar();
}
console.timeEnd("Cola: desencolar");

const arregloMedicion = [];

console.time("Arreglo: encolar con push");
for (const dato of datosMedicion) {
    arregloMedicion.push(dato);
}
console.timeEnd("Arreglo: encolar con push");

console.time("Arreglo: desencolar con shift");
while (arregloMedicion.length > 0) {
    arregloMedicion.shift();
}
console.timeEnd("Arreglo: desencolar con shift");

 console.log("ok: cola FIFO y casos vacíos");