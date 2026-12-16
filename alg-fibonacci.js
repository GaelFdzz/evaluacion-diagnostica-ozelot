/*
Algoritmo de Fibonacci
Imprimir la sucesion de Fibonacci hasta la posicion que el usuario ingrese
*/
const readline = require("readline/promises")

async function calcularFibonacci() {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
    let numeros = [0, 1]

    const limite = Number(await rl.question("Ingresa el limite de la sucesion de Fibonacci: "))
    rl.close()

    if (!Number.isInteger(limite) || limite <= 0) {
        console.log("Ingresa un numero valido positivo")
        return
    }

    for (let i = 1; i < limite - 1; i++) {
        const suma = numeros[i - 1] + numeros[i]
        numeros.push(suma)
    }

    if (limite === 1) {
        numeros = [0]
    }

    console.log(`Sucesion de Fibonacci: ${numeros}`)
}

calcularFibonacci()