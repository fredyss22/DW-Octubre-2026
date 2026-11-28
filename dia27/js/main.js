// Nivel 1 
console.log("Nivel 1 ");


let numeros = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("El array de números es: ", numeros);

console.log("El elemnto la posición 3 es: ", numeros[3]);
console.log("El elemnto la posición 6 es: ", numeros[6]);


console.log("El tamaño del array es: ", numeros.length);

numeros.unshift(50);
console.log("El elemento añadido al principio es ", numeros);

numeros.splice(110);
console.log("El elemento añadido al final es ", numeros);

// Nivel 2 
console.log("Nivel 2 ");

let elemento = 110;
let posicion = numeros.indexOf(elemento);
console.log(`el elemento " $(elemento) está en la posicion`, posicion)

numeros.reverse();
console.log("el array invertido es :", numeros)

let convertir = numeros.join(";");
console.log("Array convertido a string ", convertir);

let arrayNuevo = convertir.split(";");
console.log("Array convertido con split ", arrayNuevo);

console.log("Recorrido con Foreach");

arrayNuevo.forEach((valor, i) => {
    console.log(`el indce en posición ${i} : ${valor}`);
});

arrayNuevo.forEach((valor) => {
    let anade = 'algo';
    console.log(`${valor} : ${anade}`);
});


