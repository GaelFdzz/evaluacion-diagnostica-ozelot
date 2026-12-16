/*
Calcular la edad exacta (año, mes, semana, dia, hora)
El usuario debe ingresar su año de nacimiento, dia y hora.


**nota: se agrego el pedir al usuario el mes para poder construir correctamente la fecha del usuario
*/
const readline = require("readline/promises")

async function calcularEdadExacta() {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

    const anoNacimiento = Number(await rl.question("Ingresa tu año de nacimiento: "))
    const mesNacimiento = Number(await rl.question("Ingresa tu mes de nacimiento (1-12): "))
    const diaNacimiento = Number(await rl.question("Ingresa tu dia de nacimiento: "))
    const horaTexto = (await rl.question("Ingresa tu hora de nacimiento (Ej. 15:24): ")).trim()
    rl.close()

    if (!/^\d{1,2}:\d{2}$/.test(horaTexto)) {
        console.log("Ingresa la hora en formato HH:MM (Ej. 15:24)")
        return
    }

    const partes = horaTexto.split(":")
    const horaNacimiento = Number(partes[0])
    const minutoNacimiento = Number(partes[1])

    if (!Number.isInteger(anoNacimiento) || !Number.isInteger(mesNacimiento) || !Number.isInteger(diaNacimiento)) {
        console.log("Ingresa solo numeros enteros para año, mes y dia")
        return
    }

    if (anoNacimiento < 1900) {
        console.log("Ingresa un año valido")
        return
    }

    if (mesNacimiento < 1 || mesNacimiento > 12) {
        console.log("Ingresa un mes valido (1-12)")
        return
    }
    if (diaNacimiento < 1 || diaNacimiento > 31) {
        console.log("Ingresa un dia valido (1-31)")
        return
    }
    if (horaNacimiento < 0 || horaNacimiento > 23) {
        console.log("Ingresa una hora valida en formato 24h")
        return
    }
    if (minutoNacimiento < 0 || minutoNacimiento > 59) {
        console.log("Ingresa un minuto valido")
        return
    }

    const hoy = new Date()
    const fechaNacimiento = new Date(anoNacimiento, mesNacimiento - 1, diaNacimiento, horaNacimiento, minutoNacimiento)

    if (fechaNacimiento > hoy) {
        console.log("La fecha de nacimiento no puede ser futura")
        return
    }

    const anoActual = hoy.getFullYear()
    const mesActual = hoy.getMonth() + 1
    const diaActual = hoy.getDate()
    const horaActual = hoy.getHours()
    const minutoActual = hoy.getMinutes()

    let anos = anoActual - anoNacimiento
    let meses = mesActual - mesNacimiento
    let dias = diaActual - diaNacimiento
    let horas = horaActual - horaNacimiento
    let minutos = minutoActual - minutoNacimiento

    if (minutos < 0) {
        minutos = minutos + 60
        horas = horas - 1
    }

    if (horas < 0) {
        horas = horas + 24
        dias = dias - 1
    }

    if (dias < 0) {
        let mesAnterior = mesActual - 1
        if (mesAnterior === 0) {
            mesAnterior = 12
        }

        let diasDelMes = 31
        if (mesAnterior === 4 || mesAnterior === 6 || mesAnterior === 9 || mesAnterior === 11) {
            diasDelMes = 30
        } else if (mesAnterior === 2) {
            diasDelMes = 28
        }

        dias = dias + diasDelMes
        meses = meses - 1
    }

    if (meses < 0) {
        meses = meses + 12
        anos = anos - 1
    }

    const semanas = Math.floor(dias / 7)
    dias = dias % 7

    console.log(`Tienes: ${anos} años, ${meses} meses, ${semanas} semanas, ${dias} dias, ${horas} horas, ${minutos} minutos`)
}

calcularEdadExacta()
