const boton1 = document.querySelector('.boton1');

if (boton1) {
    const boton2 = document.querySelector('.boton2');
    const boton3 = document.querySelector('.boton3');
    const boton4 = document.querySelector('.boton4');
    const boton5 = document.querySelector('.boton5');

    let ventana = null;

    boton1.addEventListener('click', () => {
        ventana = window.open('ventana.html', 'New window', 'width=400,height=400');
    });

    boton2.addEventListener('click', () => {
        if (ventana) {
            ventana.close();
        }

    });

    boton3.addEventListener('click', () => {
        if (ventana) {
            ventana.moveTo(200, 200);
        }
    });

    boton4.addEventListener('click', () => {
        if (ventana) {
            ventana.resizeTo(800, 600);
        }
    });

    boton5.addEventListener('click', () => {

        if (ventana) {
            ventana.location.href = 'https://www.google.com';
        }
    });

}
const boton = document.querySelector(".boton");

if (boton) {

    boton.addEventListener("click", () => {
        const espacio = document.querySelectorAll(".numeros");
        espacio.forEach((div1) => {
            const randomNum = Math.floor(Math.random() * 100) + 1;
            div1.textContent = randomNum;
        });
    });
}


