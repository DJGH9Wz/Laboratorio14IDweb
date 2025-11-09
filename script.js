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
        let nmr=numeroRandom();
        if(i==1){
            while(nmr==0){
                nmr=numeroRandom();
            }
        }
        codigo+=nmr;
    }
    console.log(`El codigo es ${codigo}`);
    
}

const ejer9 = () =>{
    function distanciaEntrePuntos(x1,x2,y1,y2){
        return Math.sqrt((x2-x1)**2+(y2-y1)**2);
    }

    function distanciaAlOrigen(x1,y1){
        return Math.sqrt(x1**2+y1**2);
    }

    let x1=10, x2=15, y1=15, y2=20;
    console.log(`Distancia entre dos puntos: ${distanciaEntrePuntos(x1,x2,y1,y2)}`);
    console.log(`Distancia al origen: ${distanciaAlOrigen(x1,y1)}`);
    console.log(`Distancia al origen: ${distanciaAlOrigen(x2,y2)}`);
}

const ejer10 = () =>{
    function normalizarCalificaciones(notas){
    const max = Math.max(...notas);

    if(max === 0){
        return notas.map(() => 0);
    }
    
    return notas.map(nota=>nota/max);
    };


const calificaciones = [10, 15, 14, 16, 17];
const normalizadas = normalizarCalificaciones(calificaciones);

console.log("Original:", calificaciones);
console.log("Máximo:", Math.max(...calificaciones));
console.log("Normalizadas (0-1):", normalizadas);
   
}

const ejer11 = () =>{
    class Producto{
            #nombre;
            #precio;
            #stock;

        constructor(nombre, precio, stock){
            nombre=this.nombre;
            precio=this.precio;
            stock=this.stock;
        }

        get nombre(){
            return this.#nombre;
        }

        get precio(){
            return this.#precio;
        }

        get stock(){
            return this.#stock;
        }

        set precio(precio){
            if(precio>0){
                this.#precio=precio;
            }else{
                console.log('Precio no valido');
            }
        }

        set stock(stock){
            if(stock>=0){
                this.#stock=this.stock
            }else{
                console.log('Stock no valido')
            }
        }

        vender(cantidad){
            if(cantidad<=this.#stock){
                this.#stock-=cantidad;
            }else{
                console.log('Cantidad mayor que el stock');
            }
        }
    }

    let producto1= new Producto('Arroz',2,20);
    producto1.precio= -23;
    producto1.precio= 20;
    producto1.stock= -10;
    producto1.stock= 10;
    producto1.vender(11);
    producto1.vender(10);
}

const ejer12= () =>{
    class Producto{
            #nombre;
            #precio;
            #stock;

        constructor(nombre, precio, stock){
            nombre=this.nombre;
            precio=this.precio;
            stock=this.stock;
        }

        get nombre(){
            return this.#nombre;
        }

        get precio(){
            return '$'+Number(this.#precio);
        }

        get stock(){
            return this.#stock;
        }

        set precio(precio){
            precio=Number(precio);
            if(precio>0){
                this.#precio=precio.toFixed(2);
            }else{
                console.log('Precio no valido');
            }
        }

        set stock(stock){
            if(stock>=0){
                this.#stock=this.stock
            }else{
                console.log('Stock no valido')
            }
        }

        vender(cantidad){
            if(cantidad<=this.#stock){
                this.#stock-=cantidad;
            }else{
                console.log('Cantidad mayor que el stock');
            }
        }
    }

    let producto1= new Producto('Arroz',2.50,20);

    producto1.precio= 20.444;
    producto1.stock= -10;
    producto1.stock= 10;
    console.log('Precio Actual: '+producto1.precio);
    producto1.vender(11);
    
}

const ejer13 = () =>{
    class Figura{
        area(){
            return 0;
        }
        perimetro(){
            return 0;
        }
    }

    class Cuadrado extends Figura{
        constructor(lado){
            super();
            this.lado=lado
        }
        area(){
            return this.lado**2;
        }
        perimetro(){
            return this.lado*4;
        }
    }

    class Triangulo extends Figura{
        constructor(base,altura,ladoA,ladoB,ladoC){
            super(); 
            this.base=base;
            this.altura=altura;
            this.ladoA=ladoA; 
            this.ladoB=ladoB; 
            this.ladoC=ladoC; 
        }
        area(){
            return (this.base*this.altura)/2;
        }
        perimetro(){
            return this.ladoA+this.ladoB+this.ladoC;
        }
    }

let miTriangulo= new Triangulo(20,10,10,20,30);
let miCuadrado= new Cuadrado(20)

console.log(`CUADRADO:
        \nArea: ${miCuadrado.area()}
        \nPerimetro: ${miCuadrado.perimetro()}`); 

console.log(`TRIANGULO:
        \nArea: ${miTriangulo.area()}
        \nPerimetro: ${miTriangulo.perimetro()}`);

}

const ejer14 = () =>{
    class Usuario{
        constructor(nombre,email){
            this.nombre=nombre;
            this.email=email;
        }

        mostrarInfo(){
            return (`Nombre: ${this.nombre}\nEmail: ${this.email}`);
        }
    }

    class Administrador extends Usuario{
        constructor(nombre,email,nivel){
            super(nombre,email);
            this.nivel=nivel;
        } 

        mostrarInfo(){
            return (`${super.mostrarInfo()}\nNivel de Fidelidad: ${this.nivel}`);
        }

    }

    class Cliente extends Usuario{
        constructor(nombre,email,permisos){
            super(nombre,email);
            this.permisos=permisos;
        }

        mostrarInfo(){
            return (`${super.mostrarInfo()}\nPermisos ${this.permisos}`);
        }
    }

    let cliente1= new Cliente('Manuel','djins@gmail.com',4);
    let administrador1= new Administrador('Carlos','carlitos@gmail.com',['crear', 'editar', 'eliminar']);
    
    console.log(`\nCliente: ${cliente1.mostrarInfo()}`);
    console.log(`Administrador: ${administrador1.mostrarInfo()}`);
}

const ejer15 = () =>{
    class Usuario{
        constructor(nombre,email){
            this.nombre=nombre;
            this.email=email;
        }

        mostrarInfo(){
            return (`Nombre: ${this.nombre}\nEmail: ${this.email}`);
        }
    }

    class Administrador extends Usuario{
        constructor(nombre,email,nivel){
            super(nombre,email);
            this.nivel=nivel;
        } 

        mostrarInfo(){
            return (`${super.mostrarInfo()}\nNivel de Fidelidad: ${this.nivel}`);
        }

    }

    class Cliente extends Usuario{
        constructor(nombre,email,permisos){
            super(nombre,email);
            this.permisos=permisos;
        }

        mostrarInfo(){
            return (`${super.mostrarInfo()}\nPermisos ${this.permisos}`);
        }
    }

    let usuarios = [
    new Cliente('Manuel', 'djins@gmail.com', 4),
    new Administrador('Carlos', 'carlitos@gmail.com', ['crear', 'editar', 'eliminar']),
    new Cliente('Laura', 'laura@example.com', 3),
    new Administrador('Ana', 'ana@example.com', ['editar', 'ver']),
    ];
    usuarios.forEach(usuario =>{
        console.log(usuario.mostrarInfo());
    });
}

const ejer16 = () =>{

    class Empleado{
        constructor(nombre,sueldoB){
            this.nombre=nombre;
            this.sueldoB=sueldoB;
        }
    }

    class Programador extends Empleado{
        constructor(nombre,sueldoB,lenguaje){
            super(nombre,sueldoB);
            this.lenguaje=lenguaje;
        }

        calcularSueldo(){
            return this.sueldoB+=this.sueldoB*0.1;
        }
    }

    class ProgramadorSenior extends Programador{
        constructor(nombre,sueldoB,legnuaje){
            super(nombre,sueldoB,legnuaje);
        }
        calcularSueldo(){
            return this.sueldoB+=this.sueldoB*0.25
        }
    }


let programador1 = new Programador("Pedro", 4000, "JavaScript");
let programadorSenior1 = new ProgramadorSenior("Ana", 5000, "Python");

console.log(`${programador1.nombre}\nSueldo: ${programador1.calcularSueldo()}`);
console.log(`${programadorSenior1.nombre}\nSueldo: ${programadorSenior1.calcularSueldo()}`);
   
   
}

const ejer17 = () =>{

    class Cuenta{
        #saldo;

        constructor(saldoInicial){
            this.#saldo=saldoInicial;
        }

        depositar(monto){
            if (monto>0){
                this.#saldo+=monto;
            }
        }

        retirar(monto){
            if (monto<=this.#saldo){
                this.#saldo-=monto;
            }
        }

        getSaldo(){
            return this.#saldo;
        }
    }

    class CuentaAhorro extends Cuenta{
        retirar(monto){
            if (monto<=this.getSaldo()){
                super.retirar(monto);
            } else{
                console.log("Fondos insuficientes.");
            }
        }
    }

    class CuentaCorriente extends Cuenta{
        constructor(saldoInicial, limiteSobregiro){
            super(saldoInicial);
            this.limiteSobregiro=limiteSobregiro;
        }

        retirar(monto){
            if (monto<=this.getSaldo()+this.limiteSobregiro){
                super.retirar(monto);
            }else{
                console.log("Límite de sobregiro alcanzado.");
            }
        }
    }

    class CuentaTransferencia{
        static transferir(cuentaOrigen, cuentaDestino, monto){
            if(cuentaOrigen.getSaldo()>=monto){
                cuentaOrigen.retirar(monto);
                cuentaDestino.depositar(monto);
            }else{
                console.log("Fondos insuficientes para transferir.");
            }
        }
    }

let cuentaAhorro = new CuentaAhorro(1000);
let cuentaCorriente = new CuentaCorriente(500, 200);

cuentaAhorro.retirar(200);
cuentaCorriente.retirar(600);

CuentaTransferencia.transferir(cuentaAhorro, cuentaCorriente, 300);

console.log("Saldo Cuenta Ahorro: " + cuentaAhorro.getSaldo());
console.log("Saldo Cuenta Corriente: " + cuentaCorriente.getSaldo());
}

const ejer18 = () =>{
    class Producto{
        constructor(nombre, precio){
            this.nombre = nombre;
            this.precio = precio;
        }
    }

    class Carrito{
        constructor(){
            this.productos = [];
        }

        agregarProducto(producto){
            this.productos.push(producto);
        }

        calcularTotal(){
            return this.productos.reduce((total, producto) => total + producto.precio, 0);
        }

        mostrarResumen(){
            this.productos.forEach(producto =>{
                console.log(`${producto.nombre}: $${producto.precio}`);
            });
            console.log(`Total: $${this.calcularTotal()}`);
        }
    }

let carrito = new Carrito();
carrito.agregarProducto(new Producto("Camiseta", 20));
carrito.agregarProducto(new Producto("Pantalón", 30));
carrito.agregarProducto(new Producto("Zapatos", 50));

carrito.mostrarResumen();
}

const ejer19 = () =>{
    class Notificacion {
        enviar() {
            console.log("Enviando notificación...");
        }
    }

    class Email extends Notificacion {
        enviar() {
            console.log("Enviando notificación por Email...");
        }
    }

    class SMS extends Notificacion {
        enviar() {
            console.log("Enviando notificación por SMS...");
        }
    }

    class Push extends Notificacion {
        enviar() {
            console.log("Enviando notificación Push...");
        }
    }

    function procesarNotificaciones(notificaciones) {
        notificaciones.forEach(notificacion => {
            notificacion.enviar();
        });
    }

let notificaciones = [
    new Email(),
    new SMS(),
    new Push()
];

procesarNotificaciones(notificaciones);
}