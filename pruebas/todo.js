const assert = require("node:assert/strict");
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const {
    catalogo,
    contarServicios,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("../src/dominio/catalogo");
const { simularManana } = require("../src/simulacion");

let fallas = 0;

function probar(nombre, prueba) {
    try {
        prueba();
        console.log(`OK: ${nombre}`);
    } catch (error) {
        fallas++;
        console.error(`FALLA: ${nombre}: ${error.message}`);
    }
}

probar("Nodo: dato y enlace inicial", () => {
    const nodo = new Nodo("dato");
    assert.strictEqual(nodo.dato, "dato");
    assert.strictEqual(nodo.siguiente, null);
});

probar("Lista: agregar y buscar; borde vacío", () => {
    const lista = new ListaEnlazada();
    assert.strictEqual(lista.buscar(() => true), null);
    lista.agregarAlFinal({ id: 1 });
    assert.strictEqual(lista.buscar(dato => dato.id === 1).id, 1);
    assert.strictEqual(lista.tamanioRecursivo(), 1);
});

probar("Cola: FIFO; desencolar vacío", () => {
    const cola = new Cola();
    assert.strictEqual(cola.desencolar(), null);
    cola.encolar("primero");
    cola.encolar("segundo");
    assert.strictEqual(cola.desencolar(), "primero");
    assert.strictEqual(cola.desencolar(), "segundo");
    assert.strictEqual(cola.final, null);
});

probar("Pila: LIFO; desapilar vacío", () => {
    const pila = new Pila();
    assert.strictEqual(pila.desapilar(), null);
    pila.apilar("A");
    pila.apilar("B");
    assert.strictEqual(pila.desapilar(), "B");
});

probar("Registro: guardar y buscar historial inexistente", () => {
    const registro = new RegistroClinico();
    registro.registrarAtencion("Lola", { motivo: "Control", costo: 10 });
    assert.strictEqual(registro.obtenerHistorial("Lola").obtenerTamanio(), 1);
    assert.strictEqual(registro.obtenerHistorial("Toby"), null);
});

probar("Recepción: urgencia prioritaria y sala vacía", () => {
    const recepcion = new Recepcion();
    assert.strictEqual(recepcion.llamarSiguiente(), null);
    recepcion.registrarLlegada({ mascota: "Toby", tipo: "General" });
    recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
    assert.strictEqual(recepcion.llamarSiguiente().mascota, "Luna");
    assert.strictEqual(recepcion.llamarSiguiente().mascota, "Toby");
});

probar("Editor: deshacer y rehacer; pila vacía", () => {
    const editor = new Editor();
    assert.strictEqual(editor.deshacer(), false);
    const atencion = { motivo: "Control" };
    editor.agregar("Lola", atencion);
    assert.strictEqual(editor.deshacer(), true);
    assert.strictEqual(editor.registroClinico.obtenerHistorial("Lola"), null);
    assert.strictEqual(editor.rehacer(), true);
    assert.strictEqual(editor.registroClinico.obtenerHistorial("Lola").obtenerTamanio(), 1);
});

probar("Catálogo: recursión y casos inexistentes/vacíos", () => {
    const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };
    assert.strictEqual(contarServicios(catalogo), 9);
    assert.strictEqual(profundidad(catalogo), 3);
    assert.strictEqual(buscarServicio(vacia, "Nada"), null);
    assert.strictEqual(rutaDeServicio(catalogo, "Peluquería"), null);
    assert.strictEqual(precioPaquete(catalogo.subcategorias[1]), 702000);
    assert.strictEqual(serviciosEnRango(vacia, 1, 100).length, 0);
});

probar("Simulación: orden, promedios e historiales", () => {
    const resultado = simularManana();
    assert.strictEqual(resultado.resultados.length, 7);
    assert.strictEqual(resultado.resultados[3].mascota, "Rocky");
    assert.strictEqual(resultado.promedioGenerales, 58.75);
    assert.strictEqual(resultado.salaVacia, true);
    assert.strictEqual(Object.values(resultado.historiales).flat().length, 7);
});

if (fallas > 0) {
    process.exitCode = 1;
} else {
    console.log("Todas las pruebas finales pasaron.");
}