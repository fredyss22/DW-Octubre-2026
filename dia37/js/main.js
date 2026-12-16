const fondo = document.getElementById("fondo");
const frente = document.getElementById("frente");

document.addEventListener("mousemove", event => {
  const posX = event.clientX - window.innerWidth / 2;
  const posY = event.clientY - window.innerHeight / 2;

  fondo.style.transform = "translate(" + posX * -0.02 + "%, " + posY * -0.02 + "%)";
  frente.style.transform = `translate(calc(-50% + ${posX * 0.05}px), ${posY * 0.05}px)`;
});