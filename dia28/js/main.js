const fila = document.querySelectorAll(".fila-interactiva");

fila.forEach(function (fila) {

    fila.addEventListener("mouseenter", function () {
        fila.classList.add("fila-hover");
    });

    fila.addEventListener("mouseleave", function () {
        fila.classList.remove("fila-hover");
    });

    fila.addEventListener("click", function () {
        fila.classList.toggle("fila-marcada");
    });

});

