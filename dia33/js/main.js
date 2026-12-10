const boton = document.querySelector(".boton");
const cuadro = document.querySelector(".cuadro");

boton.addEventListener('click', () => {

    cuadro.classList.add("rotar");

});

const boton2 = document.querySelector(".boton2");
const parrafoAplicado = document.querySelector(".parrafoAplicado");

boton2.addEventListener('click', () => {

    parrafoAplicado.classList.toggle("cambioColor");

});



const boton3 = document.querySelector(".boton3");
const cuadro3 = document.querySelector(".cuadro3");

boton3.addEventListener('click', () => {
    cuadro3.classList.toggle("tranformar");

});

const contenedor = document.querySelector(".contenedor");
const crearCuadro = document.querySelector(".crearCuadro");
let cantidad = 0

crearCuadro.addEventListener('click', () => {
    const nuevoDiv = document.createElement('div') 
    const divNumero = document.createElement('div') 

    nuevoDiv.classList.add('cuadroCreado');
    contenedor.appendChild(nuevoDiv);
    divNumero.classList.add("numero");
    nuevoDiv.textContent = cantidad ;
    nuevoDiv.appendChild(divNumero);
    cantidad = cantidad + 1;


});