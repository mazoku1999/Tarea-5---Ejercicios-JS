// 1. Declara variables con tu nombre, edad y ciudad usando let y const
let nombre = "Rogelio Josue";
const edad = 24;
const ciudad = "Cochabamba";

// 2. Crea variables de diferentes tipos: string, number, boolean, null y undefined
let miString = "Hola";
let miNumber = 123;
let miBoolean = false;
let miNull = null;
let miUndefined;

// 3. Convierte un string numérico a número y viceversa
let textoNumero = "456";
let aNumero = Number(textoNumero);
let aTexto = String(aNumero);

// 4. Crea una calculadora simple que sume, reste, multiplique y divida dos números
let num1 = 10;
let num2 = 5;
let resultadoSuma = num1 + num2;
let resultadoResta = num1 - num2;
let resultadoMultiplicacion = num1 * num2;
let resultadoDivision = num1 / num2;

// 5. Calcula el área de un círculo dado su radio (usa Math.PI)
let radio = 7;
let area = Math.PI * (radio * radio);

// 6. Determina si un número es par o impar usando el operador módulo (%)
let n = 9;
let parOImpar = "";
if (n % 2 === 0) {
    parOImpar = "Par";
} else {
    parOImpar = "Impar";
}

// 7. Verifica si un número es positivo, negativo o cero
let x = -3;
let tipo = "";
if (x > 0) {
    tipo = "Positivo";
} else if (x < 0) {
    tipo = "Negativo";
} else {
    tipo = "Cero";
}

// 8. Determina si una persona es mayor de edad (18 años o más)
let edadPersona = 24;
let mayorEdad = "";
if (edadPersona >= 18) {
    mayorEdad = "Mayor de edad";
} else {
    mayorEdad = "Menor de edad";
}

// 9. Crea un programa que determine el día de la semana según un número del 1 al 7
let diaNumero = 3;
let diaSemana = "";
if (diaNumero === 1) {
    diaSemana = "Lunes";
} else if (diaNumero === 2) {
    diaSemana = "Martes";
} else if (diaNumero === 3) {
    diaSemana = "Miércoles";
} else if (diaNumero === 4) {
    diaSemana = "Jueves";
} else if (diaNumero === 5) {
    diaSemana = "Viernes";
} else if (diaNumero === 6) {
    diaSemana = "Sábado";
} else if (diaNumero === 7) {
    diaSemana = "Domingo";
} else {
    diaSemana = "Número inválido";
}

// 10.Verifica si un año es bisiesto
let anio = 2024;
let esBisiesto = false;
if ((anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0)) {
    esBisiesto = true;
}

// 11.Imprime los números del 1 al 10 usando un bucle for
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 12.Imprime los números pares del 0 al 20
for (let i = 0; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// 13.Crea una tabla de multiplicar de un número dado
let numeroTabla = 5;
for (let i = 1; i <= 10; i++) {
    console.log(numeroTabla + " x " + i + " = " + (numeroTabla * i));
}

// 14.Suma todos los números del 1 al 100
let suma = 0;
for (let i = 1; i <= 100; i++) {
    suma = suma + i;
}

// 15.Imprime un patrón de asteriscos en forma de triángulo
let filas = 5;
let patron = "";
for (let i = 1; i <= filas; i++) {
    let linea = "";
    for (let j = 1; j <= i; j++) {
        linea = linea + "*";
    }
    patron = patron + linea + "\n";
}
console.log(patron);

// 16.Cuenta cuántas vocales tiene una palabra
let palabra = "javascript";
let contadorVocales = 0;
for (let i = 0; i < palabra.length; i++) {
    let c = palabra[i].toLowerCase();
    if (c === "a" || c === "e" || c === "i" || c === "o" || c === "u") {
        contadorVocales = contadorVocales + 1;
    }
}

// 17.Invierte una cadena de texto (ejemplo: "hola" → "aloh")
let cadena = "hola";
let invertida = "";
for (let i = cadena.length - 1; i >= 0; i--) {
    invertida = invertida + cadena[i];
}

// 18.Verifica si una palabra es un palíndromo
let palabraPalindromo = "reconocer";
let invertida2 = "";
for (let i = palabraPalindromo.length - 1; i >= 0; i--) {
    invertida2 = invertida2 + palabraPalindromo[i];
}
let esPalindromo = palabraPalindromo === invertida2;

// 19.Convierte la primera letra de cada palabra a mayúscula
let frase = "hola mundo desde javascript";
let palabras = frase.split(" ");
for (let i = 0; i < palabras.length; i++) {
    let w = palabras[i];
    if (w.length > 0) {
        palabras[i] = w[0].toUpperCase() + w.slice(1).toLowerCase();
    }
}
let fraseCapitalizada = palabras.join(" ");

// 20.Cuenta cuántas palabras tiene una frase
let frase2 = "Este es un ejemplo de frase";
let partes = frase2.trim().split(/\s+/);
let cantidadPalabras = partes.length;

// 21.Crea un array con 5 números y muestra el mayor y el menor
let numeros = [4, 10, 2, 8, 6];
let mayor = numeros[0];
let menor = numeros[0];
for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > mayor) {
        mayor = numeros[i];
    }
    if (numeros[i] < menor) {
        menor = numeros[i];
    }
}

// 22.Suma todos los elementos de un array
let sumaArray = 0;
for (let i = 0; i < numeros.length; i++) {
    sumaArray = sumaArray + numeros[i];
}

// 23.Crea un nuevo array con el doble de cada número de un array original
let doble = [];
for (let i = 0; i < numeros.length; i++) {
    doble.push(numeros[i] * 2);
}

// 24.Elimina los elementos duplicados de un array
let conDuplicados = [1, 2, 2, 3, 4, 4, 5];
let sinDuplicados = [];
for (let i = 0; i < conDuplicados.length; i++) {
    let valor = conDuplicados[i];
    if (sinDuplicados.indexOf(valor) === -1) {
        sinDuplicados.push(valor);
    }
}

// 25.Ordena un array de números de menor a mayor
let desordenado = [5, 2, 9, 1, 7];
for (let i = 0; i < desordenado.length - 1; i++) {
    for (let j = 0; j < desordenado.length - 1 - i; j++) {
        if (desordenado[j] > desordenado[j + 1]) {
            let temp = desordenado[j];
            desordenado[j] = desordenado[j + 1];
            desordenado[j + 1] = temp;
        }
    }
}
let ordenado = desordenado;
