const Cola = require("../estructuras/Cola");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (!turno || typeof turno.tipo !== "string") {
            throw new TypeError("El turno debe incluir un tipo válido");
        }
        const tipo = turno.tipo.trim().toLowerCase();

        if (tipo === "urgencia") {
            this.urgencias.encolar(turno);
        } else if (tipo === "general") {
            this.generales.encolar(turno);
        } else {
            throw new Error(`Tipo de turno desconocido: ${turno.tipo}`);
        }
    }

    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        if (!this.generales.estaVacia()) {
            return this.generales.desencolar();
        }

        return null;
    }
}

module.exports = Recepcion;