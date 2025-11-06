const ejer3 = () =>{
    function redondeos(numero){
        console.log(`Redondeo hacia abajo: ${Math.floor(numero)}
        \n Redondeo hacia arriba: ${Math.ceil(numero)}
        \n Redondeo normal: ${Math.round(numero)}`);
    }

    let nmr=parseFloat(prompt('Ingrese el precio del producto'));
    redondeos(nmr);
}

const ejer4 = () =>{

    function numeroAleatorio(min,max){
        let numRandom = Math.round(((Math.random())*(max-min))+min);
        return numRandom;
    }

    let max=240;
    let min=200;

    console.log(`El numero aleatorio entre ${min} y ${max}
        es ${numeroAleatorio(min,max)}`);
    
}

const ejer5 = () =>{

     function numeroAleatorio(){
        let numRandom = Math.round(((Math.random())*(6-1))+1);
        return numRandom;
    }

    let dado1=numeroAleatorio();
    let dado2=numeroAleatorio();

    console.log(`Dado 1: ${dado1}
        \nDado 2: ${dado2}
        \nSuma de dados: ${dado1+dado2}`);
    
}

const ejer6 = () =>{

    function operacionesNumero(numero){
        console.log(`Elevado al cuadrado: ${Math.pow(numero,2)}
            \nElevado al cubo: ${Math.pow(numero,3)}
            \nRaiz cuadrada: ${Math.sqrt(numero)}`);

    }
    operacionesNumero(3);
    operacionesNumero(6);
    operacionesNumero(25);

}

const ejer7 = () =>{
    
    function gradosARadianes(grados){
        let radianes= grados*Math.PI/180;
        return Math.round(radianes);
    }

    function radianesAGrados(radianes){
        let grados= radianes*180/Math.PI;
        return Math.round(grados);
    }

radianes=Math.PI*2;
grados=90;

console.log(`Los radianes ${Math.round(radianes)} en grados son: ${radianesAGrados(radianes)}
\nSeno: ${Math.sin(radianes)} | Coseno: ${Math.cos(radianes)} 
\n\nLos grados ${grados} a radianes son: ${gradosARadianes(grados)}
\nSeno: ${Math.sin(gradosARadianes(grados))} | Coseno: ${Math.cos(gradosARadianes(grados))}`);

    
}

const ejer8 = () =>{
    function numeroRandom(){
        let nmrRandom=Math.round(Math.random()*9);
        return nmrRandom;
    }

    let codigo=''

    for(let i=1;i<=6;i++){
        if(i==1){
            let nmr=numeroRandom();
            while(nmr==0){
                let nmr=numeroRandom();
            }
        }
        let nmr=numeroRandom();
        codigo+=nmr;
    }
    console.log(`El codigo es ${codigo}`);
    

}

const ejer9 = () =>{
    

}