const Pila = require("../estructuras/Pila");
const RegistroClinico = require("./RegistroClinico");

class Editor {
    constructor(registroClinico = new RegistroClinico()) {
        this.registroClinico = registroClinico;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        this._vaciarRehacer();
        this.registroClinico.registrarAtencion(mascota, atencion);
        this.pilaDeshacer.apilar({ tipo: "agregar", mascota, atencion });
        return atencion;
    }

    eliminar(mascota, condicion) {
        const historial = this.registroClinico.obtenerHistorial(mascota);
        if (historial === null) {
            return null;
        }

        let anterior = null;
        let actual = historial.cabeza;
        while (actual !== null && !condicion(actual.dato)) {
            anterior = actual.dato;
            actual = actual.siguiente;
        }

        if (actual === null) {
            return null;
        }

        const atencion = historial.eliminar(dato => dato === actual.dato);
        this._vaciarRehacer();
        this.pilaDeshacer.apilar({
            tipo: "eliminar",
            mascota,
            atencion,
            anterior
        });
        return atencion;
    }

    deshacer() {
        const accion = this.pilaDeshacer.desapilar();
        if (accion === null) {
            return false;
        }

        if (accion.tipo === "agregar") {
            this._quitarAtencion(accion.mascota, accion.atencion);
        } else {
            this._restaurarAtencion(accion);
        }

        this.pilaRehacer.apilar(accion);
        return true;
    }

    rehacer() {
        const accion = this.pilaRehacer.desapilar();
        if (accion === null) {
            return false;
        }

        if (accion.tipo === "agregar") {
            this.registroClinico.registrarAtencion(accion.mascota, accion.atencion);
        } else {
            this._quitarAtencion(accion.mascota, accion.atencion);
        }

        this.pilaDeshacer.apilar(accion);
        return true;
    }

    _quitarAtencion(mascota, atencion) {
        const historial = this.registroClinico.obtenerHistorial(mascota);
        if (historial === null || historial.eliminar(dato => dato === atencion) === null) {
            throw new Error("No se encontró la atención que debía revertirse");
        }

        if (historial.estaVacia()) {
            this.registroClinico.historiales.delete(mascota);
        }
    }

    _restaurarAtencion(accion) {
        let historial = this.registroClinico.obtenerHistorial(accion.mascota);
        if (historial === null) {
            if (accion.anterior !== null) {
                throw new Error("No se encontró el historial para restaurar la atención");
            }
            this.registroClinico.registrarAtencion(accion.mascota, accion.atencion);
            return;
        }

        if (accion.anterior === null) {
            historial.agregarAlInicio(accion.atencion);
            return;
        }

        const insertada = historial.insertarDespuesDe(
            dato => dato === accion.anterior,
            accion.atencion
        );
        if (!insertada) {
            throw new Error("No se encontró la atención anterior para restaurar el orden");
        }
    }

    _vaciarRehacer() {
        this.pilaRehacer.vaciar();
    }
}

module.exports = Editor;