const assert = require("node:assert/strict");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const atenciones = require("../src/dominio/datosClinicos");

const registro = new RegistroClinico();
for (const { mascota, atencion } of atenciones) {
    registro.registrarAtencion(mascota, atencion);
}

assert.deepStrictEqual(registro.obtenerMascotas(), [
    "Lola (gata)",
    "Toby (perro)",
    "Mía (gata)"
]);

const resultadosEsperados = [
    { mascota: "Lola (gata)", cantidad: 3, total: 275000, vacunacion: "02/02" },
    { mascota: "Toby (perro)", cantidad: 3, total: 265000, vacunacion: "05/04" },
    { mascota: "Mía (gata)", cantidad: 2, total: 280000, vacunacion: null }
];

for (const esperado of resultadosEsperados) {
    const historial = registro.obtenerHistorial(esperado.mascota);
    let total = 0;
    historial.recorrer(atencion => {
        total += atencion.costo;
    });

    const vacunacion = historial.buscar(atencion =>
        atencion.motivo.toLocaleLowerCase("es-CO").includes("vacunación")
    );

    assert.strictEqual(historial.obtenerTamanio(), esperado.cantidad);
    assert.strictEqual(total, esperado.total);
    assert.strictEqual(vacunacion?.fecha ?? null, esperado.vacunacion);
}

assert.strictEqual(registro.obtenerHistorial("Paciente inexistente"), null);
console.log("OK: registro clínico, totales y búsqueda de vacunación");