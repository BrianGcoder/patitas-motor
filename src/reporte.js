const RegistroClinico = require("./dominio/RegistroClinico");
const atenciones = require("./dominio/datosClinicos");

const registro = new RegistroClinico();
for (const { mascota, atencion } of atenciones) {
    registro.registrarAtencion(mascota, atencion);
}

const formatoPesos = valor => `$${valor.toLocaleString("es-CO")}`;
const anchoFecha = 10;
const anchoMotivo = 30;
const anchoVeterinario = 18;

console.log("HISTORIALES CLÍNICOS | PATITAS");
console.log("=".repeat(74));

for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    let costoTotal = 0;

    console.log(`\n${mascota}`);
    console.log(
        `${"Fecha".padEnd(anchoFecha)}${"Motivo".padEnd(anchoMotivo)}${"Veterinario".padEnd(anchoVeterinario)}Costo`
    );
    console.log("-".repeat(74));

    historial.recorrer(atencion => {
        costoTotal += atencion.costo;
        console.log(
            `${atencion.fecha.padEnd(anchoFecha)}${atencion.motivo.padEnd(anchoMotivo)}${atencion.veterinario.padEnd(anchoVeterinario)}${formatoPesos(atencion.costo)}`
        );
    });

    const ultimaVacunacion = historial.buscar(atencion =>
        atencion.motivo.toLocaleLowerCase("es-CO").includes("vacunación")
    );
    const textoVacunacion = ultimaVacunacion
        ? `${ultimaVacunacion.fecha} - ${ultimaVacunacion.motivo}`
        : "Sin registro";

    console.log("-".repeat(74));
    console.log(`Atenciones: ${historial.obtenerTamanio()} | Costo total: ${formatoPesos(costoTotal)}`);
    console.log(`Última vacunación: ${textoVacunacion}`);
}