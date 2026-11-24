const miBoton = document.querySelector("#miBoton");
const input = document.querySelector("#input");
const output = document.querySelector("#output");
const contador = document.querySelector("#contador");

input.addEventListener("keyup", function () {

    const texto = input.value;
    const palabras = texto.split(" ");
    const numPalabras = palabras.length;
    contador.textContent = `Número de palabras: ${numPalabras}`

});

miBoton.addEventListener("click", function () {
    output.textContent = input.value;
})

const n1 = document.querySelector("#n1");
const n2 = document.querySelector("#n1");
const resultado = document.querySelector("#resultado");

function sumarNumeros() {

    const valor1 = parseFloat(n1.value);
    const valor2 = parseFloat(n2.value);
    const suma = valor1 + valor2;
    resultado.textContent = `Resultado $(suma)`;
}

n1.addEventListener("input", sumarNumeros);
n2.addEventListener("input", sumarNumeros);
