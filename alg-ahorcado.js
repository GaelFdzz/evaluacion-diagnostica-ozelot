/*
Algoritmo de ahorcado

Se genera una palabra aleatoria oculta para el usuario, y el usuario debe
ingresar letra por letra para intentar adivinar la palabra.
letra que ingresa el usuario = letra en la posicion de la palabra

max 5 errores
*/

const readline = require("readline/promises")

async function juegoAhorcado() {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
    const bancoPalabras = [
        "casa", "perro", "gato", "libro", "canela",
        "silla", "ventana", "puerta", "fortnite", "ciudad",
        "spiderman", "playa", "bosque", "rio", "nube",
        "estrella", "planeta", "doomsday", "pelota", "futbol",
        "guitarra", "piano", "pintura", "teatro", "cine",
        "linux", "teclado", "pantalla", "spacex", "codigo",
        "variable", "funcion", "ciclo", "arreglo", "objeto",
        "servidor", "base", "datos", "internet", "navegador"
    ]
    const palabraElegida = (bancoPalabras[Math.floor(Math.random() * bancoPalabras.length)]).toLowerCase()
    let intentosRestantes = 5

    const progreso = []
    for (let i = 0; i < palabraElegida.length; i++) {
        progreso.push("_")
    }

    console.log("AHORCADO")

    while (intentosRestantes > 0) {
        console.log(`
            Tienes ${intentosRestantes} intentos restantes.
            ${progreso.join(" ")}
        `)
        const letraJugador = (await rl.question("Ingresa la letra: ")).toLowerCase()

        if (letraJugador.length !== 1) {
            console.log("Ingresa solo una letra")
            continue
        }

        let acerto = false
        for (let i = 0; i < palabraElegida.length; i++) {
            if (letraJugador === palabraElegida[i]) {
                progreso[i] = letraJugador
                acerto = true
            }
        }

        if (!acerto) {
            intentosRestantes -= 1
            console.log("Esa letra no esta en la palabra")
        }

        if (!progreso.includes("_")) {
            console.log(`Felicidades has acertado la palabra: ${palabraElegida} :)`)
            rl.close()
            return
        }
    }

    console.log(`Has perdido :( La palabra era: ${palabraElegida}`)
    rl.close()
}

juegoAhorcado()
