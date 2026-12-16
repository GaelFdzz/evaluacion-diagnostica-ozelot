// Algoritmo para validar palabras o frases palindromas
/*
EJEMPLO:
reconocer
sometemos
amor a Roma
la ruta natural
*/

function validarPalindromo(palabra = ""){
    if (typeof palabra !== "string" || /[0-9]/.test(palabra)) {
        console.log("Ingresa una palabra o frase valida.")
        return
    }

    let palabraMinuscula = palabra.toLocaleLowerCase().replace(/ /g, "")
    let palabraInvertida = palabraMinuscula.split("").reverse().join("")
    
    
    if(palabraMinuscula == palabraInvertida){
        console.log("Es palindroma")
    } else{
        console.log("No es palindroma")
    }
}

validarPalindromo("Hola")
validarPalindromo("reconocer")
validarPalindromo("amor a Roma")
validarPalindromo("La ruta natural")