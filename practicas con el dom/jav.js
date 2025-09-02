
//se definen variables raiz y se llaman con base a su selector en este caso una etiqueta y una clase
const boton = document.querySelector('button');
const color = document.getElementById('color');

// se define una funcion

function generarColorHexAleatorio(){
    //variables de funcion
    let digitos = '0123456789ABCDEF'
    let colorHex = '#';

//manipulacion de las variables de funcion

for (let i = 0; i < 6; i++){
    let indiceAleatorio = Math.floor(Math.random()*16);
    colorHex += digitos[indiceAleatorio]

}
    return colorHex;
}
//evento
boton.addEventListener('click', function(){
    let colorAleatorio = generarColorHexAleatorio();
    //se actualiza el texto 
    color.textContent =colorAleatorio;
    //se actualiza el clolor de dondo
    document.body.style.backgroundColor = colorAleatorio;

})
