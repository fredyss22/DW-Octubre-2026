// const miBoton = document.querySelector("#miBoton");
// const input = document.querySelector("#input");
// const output = document.querySelector("#output");
// const contador = document.querySelector("#contador");

// input.addEventListener("keyup", function () {

//     const texto = input.value;
//     const palabras = texto.split(" ");
//     const numPalabras = palabras.length;
//     contador.textContent = `Número de palabras: ${numPalabras}`

// });

// miBoton.addEventListener("click", function () {
//     output.textContent = input.value;
// })

// const n1 = document.querySelector("#n1");
// const n2 = document.querySelector("#n1");
// const resultado = document.querySelector("#resultado");

// function sumarNumeros() {

//     const valor1 = parseFloat(n1.value);
//     const valor2 = parseFloat(n2.value);
//     const suma = valor1 + valor2;
//     resultado.textContent = `Resultado $(suma)`;
// }

// n1.addEventListener("input", sumarNumeros);
// n2.addEventListener("input", sumarNumeros);


// Crea un objeto alumno con al menos las siguientes propiedades: nombre, apellido, edad, curso. Accede a cada propiedad y muéstrala por consola.
// Deconstruye el objeto alumno y accede a sus propiedades mediante desestructuración, luego imprímelas en consola.
// Añade al objeto alumno un método que imprima el nombre completo (nombre + apellido) del alumno por consola.

let alumno = {
    
    nombre : 'Alex',
    apellido: 'Tintor',
    edad : '80',
    curso:'Diseño web',

}

console.log(alumno.nombre);
console.log(alumno.apellido);
console.log(alumno.edad);
console.log(alumno.curso);

//decontrucción

const {nombre, apellido, curso} = alumno;

console.log(nombre);
console.log(apellido);
console.log(curso);

//Función imprimir

alumno = {nombre : 'Timmy', 
    apellido : 'García', 
    curso : 'Programador',

    imprimir : function(){
        return `${this.nombre} ${this.apellido}`
    }

};

console.log("El nombre completo es "+ alumno.imprimir());


// spread

const marcas = ['Lamborghini', 'Ferrari', 'Rolls-Royce', 'McLaren'];
const masMarcas = [...marcas, 'Mercedes-Benz','Porsche','Aston Martin'];

console.log(masMarcas);

// juntar Arrays

// const = ['html','css','','' ]; 
// const = [ '','','',]; 
// const = [ '',''] ; 

console.log