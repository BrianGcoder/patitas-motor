const Recepcion = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");

const turnosManana = [
    { mascota: "Toby", tutor: "No informado", horaLlegada: "8:00", tipo: "General", motivo: "Control de vacunas" },
    { mascota: "Max", tutor: "No informado", horaLlegada: "8:05", tipo: "General", motivo: "Revisión de piel" },
    { mascota: "Luna", tutor: "No informado", horaLlegada: "8:10", tipo: "Urgencia", motivo: "Intoxicación" },
    { mascota: "Simón", tutor: "No informado", horaLlegada: "8:20", tipo: "General", motivo: "Corte de uñas" },
    { mascota: "Kira", tutor: "No informado", horaLlegada: "8:25", tipo: "Urgencia", motivo: "Herida en pata" },
    { mascota: "Nala", tutor: "No informado", horaLlegada: "8:40", tipo: "General", motivo: "Desparasitación" },
    { mascota: "Rocky", tutor: "No informado", horaLlegada: "9:00", tipo: "Urgencia", motivo: "Dificultad para respirar" }
];

function convertirHoraEnMinutos(hora) {
    const [horas, minutos] = hora.split(":").map(Number);
    return horas * 60 + minutos;
}

function formatearHora(minutosTotales) {
    const horas = Math.floor(minutosTotales / 60);
    const minutos = String(minutosTotales % 60).padStart(2, "0");
    return `${horas}:${minutos}`;
}

function simularManana(turnos = turnosManana) {
    const recepcion = new Recepcion();
    const registroClinico = new RegistroClinico();
    const editor = new Editor(registroClinico);
    const resultados = [];
    let correccionError = null;
    let indiceLlegada = 0;
    let reloj = turnos.length > 0
        ? convertirHoraEnMinutos(turnos[0].horaLlegada)
        : 0;
    let enConsulta = null;

    while (indiceLlegada < turnos.length || enConsulta !== null) {
        const siguienteLlegada = indiceLlegada < turnos.length
            ? convertirHoraEnMinutos(turnos[indiceLlegada].horaLlegada)
            : Infinity;
        const finConsulta = enConsulta === null ? Infinity : enConsulta.fin;
        reloj = Math.min(siguienteLlegada, finConsulta);

        while (
            indiceLlegada < turnos.length &&
            convertirHoraEnMinutos(turnos[indiceLlegada].horaLlegada) <= reloj
        ) {
            recepcion.registrarLlegada(turnos[indiceLlegada]);
            indiceLlegada++;
        }

        if (enConsulta !== null && enConsulta.fin === reloj) {
            const turno = enConsulta.turno;
            const resultado = {
                mascota: turno.mascota,
                tipo: turno.tipo,
                motivo: turno.motivo,
                horaLlegada: turno.horaLlegada,
                horaAtencion: formatearHora(enConsulta.inicio),
                horaFin: formatearHora(enConsulta.fin),
                esperaMinutos: enConsulta.inicio - convertirHoraEnMinutos(turno.horaLlegada)
            };
            resultados.push(resultado);

            const atencion = {
                fecha: "Sábado",
                horaLlegada: turno.horaLlegada,
                horaAtencion: resultado.horaAtencion,
                tutor: turno.tutor,
                tipo: turno.tipo,
                motivo: turno.motivo,
                veterinario: null,
                costo: null
            };

            if (correccionError === null) {
                const mascotaEquivocada = turno.mascota === "Toby" ? "Max" : "Toby";
                editor.agregar(mascotaEquivocada, atencion);
                const deshecho = editor.deshacer();
                if (!deshecho) {
                    throw new Error("No se pudo deshacer el registro equivocado");
                }
                correccionError = {
                    mascotaEquivocada,
                    mascotaCorrecta: turno.mascota,
                    deshecho
                };
            }
            editor.agregar(turno.mascota, atencion);
            enConsulta = null;
        }

        if (enConsulta === null) {
            const siguiente = recepcion.llamarSiguiente();
            if (siguiente !== null) {
                const inicio = reloj;
                enConsulta = { turno: siguiente, inicio, fin: inicio + 20 };
            }
        }
    }

    const llamadaConSalaVacia = recepcion.llamarSiguiente();
    const historiales = {};
    for (const mascota of registroClinico.obtenerMascotas()) {
        historiales[mascota] = registroClinico.obtenerHistorial(mascota).aArreglo();
    }

    function promedioEspera(tipo) {
        let totalEspera = 0;
        let cantidad = 0;
        for (const resultado of resultados) {
            if (resultado.tipo.toLowerCase() === tipo.toLowerCase()) {
                totalEspera += resultado.esperaMinutos;
                cantidad++;
            }
        }
        return cantidad === 0 ? 0 : totalEspera / cantidad;
    }

    return {
        resultados,
        promedioUrgencias: promedioEspera("Urgencia"),
        promedioGenerales: promedioEspera("General"),
        historiales,
        correccionError,
        salaVacia: llamadaConSalaVacia === null
    };
}

if (require.main === module) {
    const {
        resultados,
        promedioUrgencias,
        promedioGenerales,
        historiales,
        correccionError,
        salaVacia
    } = simularManana();
    console.log("Atenciones de la mañana");
    console.table(resultados);
    console.log(`Espera promedio de urgencias: ${promedioUrgencias.toFixed(2)} minutos`);
    console.log(`Espera promedio de consultas generales: ${promedioGenerales.toFixed(2)} minutos`);
    console.log(
        `Corrección: se registró por error bajo ${correccionError.mascotaEquivocada}, se deshizo y quedó bajo ${correccionError.mascotaCorrecta}.`
    );
    console.log(`Sala vacía: ${salaVacia ? "no hay turnos pendientes" : "quedaron turnos pendientes"}`);
    console.log("Historiales actualizados");
    for (const [mascota, atenciones] of Object.entries(historiales)) {
        console.log(mascota);
        console.table(atenciones.map(atencion => ({
            horaAtencion: atencion.horaAtencion,
            motivo: atencion.motivo,
            veterinario: atencion.veterinario ?? "No informado",
            costo: atencion.costo ?? "No informado"
        })));
    }
}

module.exports = { simularManana, convertirHoraEnMinutos, formatearHora };