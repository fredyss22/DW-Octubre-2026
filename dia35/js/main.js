const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'vertical',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});


//segundo

const imagenes = document.querySelector('.imagenes');

const siguiente = document.querySelector('.siguiente');
const anterior = document.querySelector('.anterior');

let posicion = 0;

siguiente.addEventListener('click', function () {

  if (posicion < 1) {
    posicion++;
  }

  imagenes.style.transform = `translateX(-${posicion * 200}px)`;


});

anterior.addEventListener('click', function () {

  if (posicion > 0) {
    posicion--;
  }

  imagenes.style.transform = `translateX(-${posicion * 200}px)`;

});