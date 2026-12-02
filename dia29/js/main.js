function Obtenerpares() {

    const pares = [];

    for (let i = 0; i <= 100; i++) {

        if (i % 2 === 0) {

            pares.unshift(i);

        }


    }

    return pares;

}

console.log(Obtenerpares());

function hacercuadro() {

    for (let i = 0; i <= 5; i++) {

        let linea = "";
        for (let j = 0; j <= 5; j++) {

            linea += "*";
        }
        console.log(linea)

    }

}

hacercuadro();


function hacercuadro2() {

    for (let i = 0; i <= 5; i++) {

        let linea = "";
        for (let j = 0; j <= 5; j++) {

            if (i == 0 || i == 5 - 1 || j == 0 || j == 5 - 1) {
                linea += "*";

            } else {
                linea += "  ";
            }
        }
        console.log(linea)

    }

}

hacercuadro2();