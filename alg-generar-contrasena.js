/*
Algoritmo para generar contraseñas aleatorias
long min 8 caracteres,
al menos una mayuscula,
un caracter especial y
un numero
*/

function generarContrasena() {
    const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz"
    const letrasMayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const numeros = "0123456789"
    const caracteresEspeciales = "!@#$%&*?"
    const todosLosCaracteres = letrasMinusculas + letrasMayusculas + numeros + caracteresEspeciales
    const longitudMinima = 8
    let contrasenaGenerada = ""

    contrasenaGenerada += letrasMayusculas[Math.floor(Math.random() * letrasMayusculas.length)]
    contrasenaGenerada += numeros[Math.floor(Math.random() * numeros.length)]
    contrasenaGenerada += caracteresEspeciales[Math.floor(Math.random() * caracteresEspeciales.length)]

    for (let i = contrasenaGenerada.length; i < longitudMinima; i++) {
        const indiceAleatorio = Math.floor(Math.random() * todosLosCaracteres.length)
        contrasenaGenerada += todosLosCaracteres[indiceAleatorio]
    }

    console.log(contrasenaGenerada)
}

generarContrasena()
