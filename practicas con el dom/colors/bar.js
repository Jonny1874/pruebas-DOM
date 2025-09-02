
//se llaman a los inouts
const inputRojo = document.getElementById('rojo');
const inputverde = document.getElementById('verde');
const inputAzul = document.getElementById('azul');
// se ;;aman los parrafos
const textoRojo = document.getElementById('texto-rojo');
const textoVerde = document.getElementById('texto-verde');
const textoAzul = document.getElementById('texto-azul');
//se vincula el valor del input
let rojo = inputRojo.value;
let verde = inputverde.value;
let azul = inputAzul.value;
//se llaman a los parrafos se utiliza a una funcion
//para los textos y se utiliza la variable de valor para colocarlo en parrafo
textoRojo.innerText = rojo;
textoVerde.innerText =verde;
textoAzul.innerText = azul;


function actualizarColor(rojo,verde,azul){
    const colorRGB = `rgb(${rojo}, ${verde}, ${azul})`;
    document.body.style.background = colorRGB;
}


// para actualizar red (Rojo)
inputRojo.addEventListener('change', (e) => {
    rojo = e.target.value;
    textoRojo.innerText = rojo;
    actualizarColor(rojo,verde,azul);   //SE LLAMA a la funcion creada anteriormente
});

// para actualizar verde (Verde)
inputverde.addEventListener('change', (e) => {
    verde = e.target.value;
    textoVerde.innerText = verde;
    actualizarColor(rojo,verde,azul);
});

// para actualizar azul (azul)
inputAzul.addEventListener('change', (e) => {
    azul = e.target.value;
    textoAzul.innerText = azul;
    actualizarColor(rojo,verde,azul);
});

 
