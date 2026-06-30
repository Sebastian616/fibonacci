const prompt = require('prompt-sync')();

const x = Number(prompt("ingrese su numero: "));
const y = Number(prompt("ingrese su numero: "));
let repeticiones = 10
let resultado = x + y

while (resultado < 100) {
    resultado = resultado + resultado
    console.log(resultado)
    if (resultado === 20) {
        return "finaliza la sucesion"
    }
} 
//ae