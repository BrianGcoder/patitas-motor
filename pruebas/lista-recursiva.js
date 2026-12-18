const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const atenciones = require("../src/dominio/datosClinicos");

const registro = new RegistroClinico();
for (const { mascota, atencion } of atenciones) {
    registro.registrarAtencion(mascota, atencion);
}

for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    assert.strictEqual(historial.tamanioRecursivo(), historial.obtenerTamanio());
    assert.strictEqual(historial.costoTotalRecursivo(), historial.costoTotal());
    assert.strictEqual(
        historial.buscarRecursivo(atencion => atencion.costo === 0),
        historial.buscar(atencion => atencion.costo === 0)
    );
}

const historialLola = registro.obtenerHistorial("Lola (gata)");
const salidaOriginal = console.log;
const salidaReversa = [];
console.log = dato => salidaReversa.push(dato);
try {
    historialLola.imprimirAlReves();
} finally {
    console.log = salidaOriginal;
}
assert.deepStrictEqual(
    salidaReversa.map(atencion => atencion.fecha),
    ["20/05", "15/03", "02/02"]
);

const listaGrande = new ListaEnlazada();
for (let indice = 0; indice < 100_000; indice++) {
    listaGrande.agregarAlFinal({ costo: 1 });
}
assert.throws(() => listaGrande.tamanioRecursivo(), RangeError);
console.log("OK: recursión coincide con iteración; 100.000 nodos causan RangeError");