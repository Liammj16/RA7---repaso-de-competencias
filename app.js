// Variables y tipos
let cafeteria = "Café Aroma";
let mesas = 10;
let abierto = true;

// Arrays
let productos = ["Café", "Croissant", "Batido"];

// Operadores
let precioCafe = 2;
let precioCroissant = 3;
let total = precioCafe + precioCroissant;

console.log(total);

// Bucles
for(let i = 0; i < productos.length; i++) {
    console.log(productos[i]);
}

// Funciones + DOM + Strings + Condicionales
function hacerPedido() {

    let nombre = document.getElementById("nombre").value;
    let producto = document.getElementById("producto").value;

    let mensaje = nombre + " ha pedido un " + producto;

    if(nombre == "") {
        document.getElementById("mensaje").innerHTML = "Escribe tu nombre";
    } else {
        document.getElementById("mensaje").innerHTML = mensaje;
    }
}

// Eventos + Math
function mesaRandom() {

    let numeroMesa = Math.floor(Math.random() * mesas) + 1;

    document.getElementById("mesa").innerHTML = "Mesa asignada: " + numeroMesa;
}

// Fechas
function mostrarFecha() {

    let fecha = new Date();

    document.getElementById("fecha").innerHTML = fecha;
}
