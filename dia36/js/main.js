const botones = document.querySelectorAll('.nav-button');
const paginas = document.querySelectorAll('main>section');

botones.forEach((button, botonIndex) => {
  button.addEventListener('click', () => {
    const botonActivo = document.querySelector('.nav-button.active');
    if (botonActivo) {
      botonActivo.classList.remove("active");
      botonActivo.setAttribute("aria-selected", "false");
    }
    const seleccionActivo = document.querySelector('main>section.active');

    if (seleccionActivo) {
      seleccionActivo.classList.remove("active");
      seleccionActivo.setAttribute("aria-hidden", "true");
    }

    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    paginas[botonIndex].classList.add("active");
    paginas[botonIndex].setAttribute("aria-hidden", "false");

  });

});