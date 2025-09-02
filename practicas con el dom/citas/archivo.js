//seleccionar los elemntos HTML
let botonElem = document.getElementById('boton-cambiar-cita');
let citaElem = document.getElementById('cita');
let autorElem = document.getElementById('autor');

//para generar indices aleatorios

function generarEnteroAleatorio(minimo, maximo){
    minimo = Math.ceil(minimo);
    maximo = Math.ceil(maximo);
    // incluye el minimo pero no el maxico
    return Math.floor(Math.random() * (maximo - minimo) + minimo);
}


// para seleccionar una cita de forma aletoria
//cuando se incia la apalicacion

let indiceAleatorio = generarEnteroAleatorio(0,citas.length);

//seleccion una cita aleatoria

function cambiarCita(){
    let indiceAleatorio = generarEnteroAleatorio(0, citas.length);
    citaElem.textContent = `"${citas[indiceAleatorio].texto}"`
    autorElem.textContent = citas[indiceAleatorio].autor;
}

cambiarCita();


// para cambiar la cita al hacer click en el boton
botonElem.addEventListener('click', cambiarCita)