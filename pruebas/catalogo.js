const assert = require("node:assert/strict");
const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("../src/dominio/catalogo");

assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);
assert.deepStrictEqual(
    serviciosEnRango(catalogo, 80000, 150000).map(servicio => servicio.nombre),
    [
        "Consulta a domicilio",
        "Dermatología",
        "Cardiología",
        "Con anestesia",
        "Triple felina"
    ]
);

const especializada = catalogo.subcategorias[0].subcategorias[0];
especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [{ nombre: "Examen ocular", precio: 100000 }],
    subcategorias: []
});

assert.equal(contarServicios(catalogo), 10);
assert.equal(profundidad(catalogo), 4);
assert.equal(buscarServicio(catalogo, "Consulta general").precio, 60000);
assert.equal(buscarServicio(catalogo, "Examen ocular").precio, 100000);
assert.equal(buscarServicio(catalogo, "Peluquería"), null);
assert.deepStrictEqual(rutaDeServicio(catalogo, "Gata"), [
    "Patitas",
    "Cirugías",
    "Esterilización",
    "Gata"
]);
assert.equal(rutaDeServicio(catalogo, "Peluquería"), null);
assert.equal(precioPaquete(catalogo.subcategorias[1]), 702000);
assert.deepStrictEqual(
    serviciosEnRango(catalogo, 80000, 150000).map(servicio => servicio.nombre),
    [
        "Consulta a domicilio",
        "Dermatología",
        "Cardiología",
        "Examen ocular",
        "Con anestesia",
        "Triple felina"
    ]
);

assert.equal(buscarServicio({ nombre: "Vacía", servicios: [], subcategorias: [] }, "Nada"), null);
assert.deepStrictEqual(
    serviciosEnRango({ nombre: "Vacía", servicios: [], subcategorias: [] }, 1, 10),
    []
);

listarCatalogo(catalogo);
console.log("OK: recursión, rutas, paquetes, rangos y casos vacíos del catálogo");