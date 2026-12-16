/*
CRUD de usuarios

Se maneja una lista de usuarios en memoria

GET
POST
PUT
DELETE

Cada vez que se agrega, edita o elimina un usuario se muestra la lista actualizada.
*/

const readline = require("readline/promises")
const { randomUUID, randomBytes, scryptSync } = require("crypto")

function hashearContrasena(contrasena) {
    const salt = randomBytes(16).toString("hex")
    const hash = scryptSync(contrasena, salt, 64).toString("hex")
    return `${salt}:${hash}`
}

function listarUsuarios(usuarios) {
    console.log("\nLISTA DE USUARIOS")

    if (usuarios.length === 0) {
        console.log("No hay usuarios registrados")
        return
    }

    for (let i = 0; i < usuarios.length; i++) {
        const usuario = usuarios[i]
        console.log(`ID: ${usuario.id} | Usuario: ${usuario.nombre} | Edad: ${usuario.edad} | Contraseña: ********`)
    }
}

async function pedirDatosUsuario(rl) {
    const nombre = (await rl.question("Nombre de usuario: ")).trim()
    if (nombre === "") {
        console.log("El nombre de usuario no puede estar vacio")
        return null
    }

    const edad = Number(await rl.question("Edad: "))
    if (!Number.isInteger(edad) || edad <= 0) {
        console.log("Ingresa una edad valida")
        return null
    }

    const contrasena = await rl.question("Contraseña: ")
    if (contrasena.trim() === "") {
        console.log("La contraseña no puede estar vacia")
        return null
    }

    return { nombre, edad, contrasena: hashearContrasena(contrasena) }
}

async function agregarUsuario(rl, usuarios) {
    const datos = await pedirDatosUsuario(rl)
    if (datos === null) {
        return false
    }

    const usuarioNuevo = {
        id: randomUUID(),
        nombre: datos.nombre,
        edad: datos.edad,
        contrasena: datos.contrasena
    }
    usuarios.push(usuarioNuevo)
    console.log("Usuario agregado correctamente")
    return true
}

async function editarUsuario(rl, usuarios) {
    const id = (await rl.question("Ingresa el id del usuario a editar: ")).trim()
    let usuario = null
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].id === id) {
            usuario = usuarios[i]
            break
        }
    }

    if (usuario === null) {
        console.log("No existe un usuario con ese id")
        return
    }

    const datos = await pedirDatosUsuario(rl)
    if (datos === null) {
        return
    }

    usuario.nombre = datos.nombre
    usuario.edad = datos.edad
    usuario.contrasena = datos.contrasena
    console.log("Usuario editado correctamente")
    listarUsuarios(usuarios)
}

async function eliminarUsuario(rl, usuarios) {
    const id = (await rl.question("Ingresa el id del usuario a eliminar: ")).trim()
    let posicion = -1
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].id === id) {
            posicion = i
            break
        }
    }

    if (posicion === -1) {
        console.log("No existe un usuario con ese id")
        return
    }

    usuarios.splice(posicion, 1)
    console.log("Usuario eliminado correctamente")
    listarUsuarios(usuarios)
}

async function crudUsuarios() {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
    const usuarios = []
    let continuar = true

    while (continuar) {
        console.log(`
            CRUD DE USUARIOS
            1. Agregar usuario
            2. Editar datos de usuario
            3. Eliminar usuario
            4. Ver lista de usuarios
            5. Salir
        `)
        const opcion = (await rl.question("Elige una opcion: ")).trim()

        switch (opcion) {
            case "1":
                if (await agregarUsuario(rl, usuarios)) {
                    listarUsuarios(usuarios)
                }
                break
            case "2":
                await editarUsuario(rl, usuarios)
                break
            case "3":
                await eliminarUsuario(rl, usuarios)
                break
            case "4":
                listarUsuarios(usuarios)
                break
            case "5":
                continuar = false
                break
            default:
                console.log("Opcion no valida")
        }
    }

    rl.close()
}

crudUsuarios()
