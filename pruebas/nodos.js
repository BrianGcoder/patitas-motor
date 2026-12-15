const Nodo = require("../src/nodo");

const atencion1 = {
    fecha: "02/02",
    motivo: "vacunación",
    veterinario: "Dra. Rios",
    costo: 85000
};
    const nodo1= new Nodo(atencion1);

    console.log(nodo1)
console.log(nodo1.dato);
console.log(nodo1.dato.motivo);
console.log(nodo1.dato.costo);
console.log(nodo1.siguiente); 