const li = document.querySelectorAll('.uno,.dos,.tres,.cuatro,.cinco');
const colores = ['red','blue','green','gray', 'black'];

li.forEach((element, index) => {

    element.style.backgroundColor = colores[index];
    
});


const mensaje = document.querySelectorAll('.parrafo');
mensaje.forEach(p =>{

    p.append('🍣 🍎 🍓 ☕ 🍺');
});

const botones = document.querySelectorAll('button');

botones.forEach(boton =>{

    boton.addEventListener('click', ()=>{
    boton.textContent= 'nuevo texto';

    });

});