const Nodo = require("../src/Nodo");
//* se inicia la clase que manejará o administrará los nodos
class ListaEnlazada {
    constructor() {
         this.cabeza = null;
         this.cola = null;
         this.tamanio = 0;
        }
        //*inicia un nodo y si es vacio el sera cab. y cola
agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);
    if (this.estaVacia()) {
        this.cabeza = nuevoNodo;
        this.cola = nuevoNodo;
    } else {
        this.cola.siguiente = nuevoNodo;
        this.cola = nuevoNodo;

    }
    this.tamanio++;
}
//*inicia un nodo pero si hay elementos el nuevo apunta a la cabeza actual y luego actualiza la var. para que apunte al nuevo nodo.
agregarAlInicio(dato){
    const nuevoNodo = new Nodo(dato);
    if (this.estaVacia()) {
        this.cabeza = nuevoNodo;
        this.cola = nuevoNodo;        
    } else {
        nuevoNodo.siguiente = this.cabeza;
        this.cabeza = nuevoNodo;
    }
    this.tamanio++;
}
recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
        callback(actual.dato);
        actual = actual.siguiente;
    }
}
aArreglo(){
    const datos = [];
    this.recorrer((dato) => datos.push(dato));
    return datos;
}
buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
        if (condicion(actual.dato)) {
            return actual.dato;
        }
        actual = actual.siguiente;
    }
    return null;
}
insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
        if (condicion(actual.dato)) {
            const nuevoNodo = new Nodo(dato);
            nuevoNodo.siguiente = actual.siguiente;
            actual.siguiente = nuevoNodo;
            if (actual === this.cola) {
                this.cola = nuevoNodo;
            }
            this.tamanio++;
            return true;
        }
        actual = actual.siguiente;
    }
    return false;
}
eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;
    while (actual !== null) {
        if (condicion(actual.dato)) {
            if (anterior === null) {
                this.cabeza = actual.siguiente;
            } else {
                anterior.siguiente = actual.siguiente;
            }
            if (actual === this.cola) {
                this.cola = anterior;
            }
            this.tamanio--;
            return actual.dato;
        }
        anterior = actual;
        actual = actual.siguiente;
    }
    return null;
}
estaVacia() {
    return this.tamanio === 0;
}
obtenerTamanio() {
    return this.tamanio;
}
}
module.exports = ListaEnlazada;
