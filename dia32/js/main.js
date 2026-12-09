const boton1 = document.querySelector(".boton1");
const parrafo1 = document.querySelector(".parrafo1");

boton1.addEventListener('click', ()=>{
    if(parrafo1.style.backgroundColor === 'black'){
        parrafo1.style.backgroundColor = 'white';
        parrafo1.style.color = 'black';
    }else{
        parrafo1.style.backgroundColor = 'black';
        parrafo1.style.color = 'white';
    };

});

const boton2 = document.querySelector(".boton2");
const cuadro = document.querySelector(".cuadro");

boton2.addEventListener('click', ()=>{
    if(cuadro.style.width  === '20vw'){
        cuadro.style.width  = '80vw';
        cuadro.style.height   = '80vw';
    }else{
        cuadro.style.width  = '20vw';
        cuadro.style.height  = '20vw';
    };

});

const boton3 = document.querySelector(".boton3");
const cuadro3 = document.querySelector(".cuadro3");

boton3.addEventListener('click', ()=>{
    if(cuadro3.style.transform  === '' ){
        cuadro3.style.transform  = 'scale(0,5)';
    }else if(cuadro3.style.transform  === 'scale(0,5)'){
        cuadro3.style.transform  = 'rotate(45deg)';
    }else if(cuadro3.style.transform  === 'rotate(45deg)'){
        cuadro3.style.transform  = 'scale(0,5)';
    }
    else{
        cuadro3.style.transform  = '';

    };
});
    // cuadro3.style.transform  = '';);

    // if(cuadro3.style.transform  === ''){
    //     cuadro3.style.transform  = 'scale(0,5)';
    // }else if(cuadro3.style.transform  === 'scale(0,5)'){
    //     cuadro3.style.transform  = 'rotate(45deg)';
    // }else{
    //     cuadro3.style.transform  = 'rotate(45deg)';

    // }