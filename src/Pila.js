const Nodo = require("./Nodo");

class Pila {
    constructor() {
        this.tope = null;
        this._tamanio = 0;
    }

    apilar(dato) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = this.tope;
        this.tope = nuevoNodo;
        this._tamanio++;
    }

    desapilar() {
        if (this.estaVacia()) {
            return null;
        }

        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;
        this._tamanio--;
        return dato;
    }

    verTope() {
        return this.estaVacia() ? null : this.tope.dato;
    }

    estaVacia() {
        return this.tope === null;
    }

    tamanio() {
        return this._tamanio;
    }

    vaciar() {
        this.tope = null;
        this._tamanio = 0;
    }
}

module.exports = Pila;