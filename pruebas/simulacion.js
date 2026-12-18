const assert = require("node:assert/strict");
const { simularManana } = require("../src/simulacion");

const {
    resultados,
    promedioUrgencias,
    promedioGenerales,
    historiales,
    correccionError,
    salaVacia
} = simularManana();

assert.deepStrictEqual(
    resultados.map(resultado => [resultado.mascota, resultado.horaAtencion, resultado.esperaMinutos]),
    [
        ["Toby", "8:00", 0],
        ["Luna", "8:20", 10],
        ["Kira", "8:40", 15],
        ["Rocky", "9:00", 0],
        ["Max", "9:20", 75],
        ["Simón", "9:40", 80],
        ["Nala", "10:00", 80]
    ]
);

for (const resultado of resultados) {
    const [horaLlegada, minutoLlegada] = resultado.horaLlegada.split(":").map(Number);
    const [horaAtencion, minutoAtencion] = resultado.horaAtencion.split(":").map(Number);
    assert.ok(horaAtencion * 60 + minutoAtencion >= horaLlegada * 60 + minutoLlegada);
}

assert.ok(Math.abs(promedioUrgencias - 8.3333333333) < 0.000001);
assert.strictEqual(promedioGenerales, 58.75);
assert.strictEqual(Object.keys(historiales).length, 7);
assert.strictEqual(Object.values(historiales).reduce((total, atenciones) => total + atenciones.length, 0), 7);
assert.deepStrictEqual(historiales.Toby.map(atencion => atencion.motivo), ["Control de vacunas"]);
assert.deepStrictEqual(historiales.Max.map(atencion => atencion.motivo), ["Revisión de piel"]);
assert.ok(Object.values(historiales).flat().every(atencion => atencion.costo === null));
assert.ok(Object.values(historiales).flat().every(atencion => atencion.veterinario === null));
assert.deepStrictEqual(correccionError, {
    mascotaEquivocada: "Max",
    mascotaCorrecta: "Toby",
    deshecho: true
});
assert.strictEqual(salaVacia, true);
console.log("OK: simulación, prioridades, historiales, corrección y sala vacía");