//Punto 1 
/*Autenticación de Usuario (Variables, do...while , console.log .if...else , break )
Al iniciar el script, el sistema debe pedir un Nombre de Usuario y una Contraseña (PIN
numérico)
.Debes declarar previamente con const el usuario y el PIN correctos en tu código (ej: 
const USER_VALIDO = "admin" , 
• Utiliza un ciclo const PIN_VALIDO = "1234" )
.Utilizar un ciclo do...while para darle al usuario un máximo de 3 intentos.
Si ingresa los datos correctamente, usa break para cortar el ciclo, muestra un 
mensaje de bienvenida y permite que el código continúe. 
Si falla 3 veces, el programa debe mostrar un alert de error y detenerse 
(puedes usar una variable booleana para controlar si pasó o no la validación)*/
const USER_VALIDO = "admin";
const PIN_VALIDO = 1234;
let intentos = 0;
let acceso = false;
do { 
    let respuesta = prompt("Desea ingresar sus datos? si/no")
    if (respuesta == "si"){
        let Nombre = prompt("ingrese su nombre:")
        let contraseña = parseInt(prompt("ingrese su contraseña:"))
        if (Nombre == USER_VALIDO && contraseña == PIN_VALIDO){
        console.log ("Bienvenido "+ Nombre);
        acceso = true;
        break;
}
    else {
        alert("Error en los datos ingresados");
        intentos++;
    }
}
} while (intentos < 3);
    if (!acceso){
        alert("Superaste el limite de intentos, vuelve a intentarlo mas tarde");
    }
/* PUNTO 2  
Una vez autenticado, el usuario entrará a un ciclo 
usando prompt .
while que mostrará un menú principal
El ciclo debe repetirse hasta que el usuario decida ingresar "ESC" o seleccione la opción
"Salir".
las opciones del menú deben ser evaluadas utilizando la estructura switch.*/

    if (acceso == true){
        let option = "";
        
        while (option != "3") {
        let option = prompt("seleccione una opcion: \n1. Asignar turno \n2. Calculadora de cuotas \n3. salir");
            switch (option) {
                case "1":
                    let turno = parseInt(prompt("¿Cuantos turnos desea resigtrar? "));
                    for (let i = 1; i <= turno; i++) {
                        let nombre = prompt("ingrese el nombre del alumno:");
                        if (nombre == "") {
                            continue;
                        } alert("Turno registrado para " + nombre);
                        console.log("Turno registrado para " + nombre);
                    }
                break;
                case "2":
                    alert("CALCULADORA DE CUOTAS")
                break;
                case "3":
                    alert("SALIR")
                break;
            default:
            alert("Opcion no valida")
            break;
            }
            option = prompt("seleccione una opcion: \n1. Asignar turno \n2. Calculadora de cuotas \n3. salir");
        }
    }