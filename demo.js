const Editor = require("./src/dominio/Editor");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const {
    catalogo,
    listarCatalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = require("./src/dominio/catalogo");
const { simularManana } = require("./src/simulacion");

const formatoPesos = valor => `$${valor.toLocaleString("es-CO")}`;

console.log("1. Catálogo de servicios");
listarCatalogo(catalogo);

console.log("\n2. Simulación de recepción con urgencias");
const simulacion = simularManana();
console.table(simulacion.resultados);
console.log(`Promedio urgencias: ${simulacion.promedioUrgencias.toFixed(2)} min`);
console.log(`Promedio generales: ${simulacion.promedioGenerales.toFixed(2)} min`);

console.log("\n3. Corrección con deshacer y rehacer");
console.log(
    `Registro equivocado en ${simulacion.correccionError.mascotaEquivocada}: deshecho; registro correcto en ${simulacion.correccionError.mascotaCorrecta}.`
);
const editorDemo = new Editor(new RegistroClinico());
const atencionDemo = { motivo: "Prueba de deshacer y rehacer" };
editorDemo.agregar("Lola", atencionDemo);
const deshecho = editorDemo.deshacer();
const rehecho = editorDemo.rehacer();
console.log(`Deshacer: ${deshecho ? "OK" : "FALLA"}; rehacer: ${rehecho ? "OK" : "FALLA"}`);

console.log("\n4. Historiales finales de la mañana");
for (const [mascota, atenciones] of Object.entries(simulacion.historiales)) {
    console.log(mascota);
    console.table(atenciones.map(atencion => ({
        horaAtencion: atencion.horaAtencion,
        motivo: atencion.motivo,
        tutor: atencion.tutor,
        veterinario: atencion.veterinario ?? "No informado",
        costo: atencion.costo === null ? "No informado" : formatoPesos(atencion.costo)
    })));
}

console.log("\n5. Búsqueda y paquete");
const servicio = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");
const cirugias = catalogo.subcategorias.find(categoria => categoria.nombre === "Cirugías");
console.log(`Servicio: ${servicio.nombre}`);
console.log(`Ruta: ${ruta.join(" > ")}`);
console.log(`Precio individual: ${formatoPesos(servicio.precio)}`);
console.log(`Paquete Cirugías con descuento: ${formatoPesos(precioPaquete(cirugias))}`);