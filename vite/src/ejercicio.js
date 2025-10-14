let nombre = "Sergio";
const NACIONALIDAD = "española";
var edad = 24 ;

console.log("que es esto");

let producto = {
    0: "Tipo: mueble",
    1: "Tamaño: grande",
    2: "Características: Espacioso, bonito, hecho de madera, cuatro patas, imposible de montar",
    3: "Precio: 28$",
    4: "Stock: cada vez menor", 
};

for (let index = 0; index < 5; index++) {
    console.log("Dato del producto: "+producto[index])
};

console.log(`El producto ${producto[0]} tiene un stock ${producto[4]}`);

console.log("llega hasta aquí?");

let comida = "tomate";
let comida1 = "carne"; 

segundo(comida, comida1);

function scope(){
    let variableNoGlobal = "No";
    let variableGlobal = "yes";
    console.log(variableGlobal, variableNoGlobal);
    segundo(variableNoGlobal, variableGlobal);
}

function segundo (var1, var2){
    console.log(var1, var2);
}

scope();

function factorial(number){
    let result = 1;
    for (let index = 1; index <= number; index++){
        result = result*index;
    }
    return result;
}

console.log(factorial(10));


