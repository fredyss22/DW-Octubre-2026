function Obtenerpares (){

    const pares = [];

    for(let i=0; i <= 100; i++){

        if (i%2 === 0 ){
        
         pares.unshift(i);
            
        }
        
        
    }

    return pares;

}

console.log(Obtenerpares());



// function Obtenercuadrado(){
//     let columna;
//     const pares = [];


//     for( let i = 1; i<=5; i++ ){

//         for(let j = 1; j<=5; j++ ){

//          pares.unshift("*");

//         }

//     }

//     return pares;
// }

// console.log(Obtenercuadrado());
const cuadrado = [];
for( let i = 1; i<=5; i++ ){

    cuadrado [i] = [];
    for(let j = 1; j<=5; j++ ){

        cuadrado[i][j] = cuadrado.push(`*`);

        console.log([j])

    }
    console.log([i])


}
    console.log(cuadrado)
