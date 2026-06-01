let nombre = "Nataly Gutierrez";
nombre = "Nataly Gutierrez Franco";

console.log ("Mi nombre", nombre)

let mensaje: string;

//any, evitar usarlo porque desactiva la verificación de tipos

const frutas: String[] = ["manzana", "pera", "uvas"]
const notes: number[] = [7, 6.5, 8.9]

frutas.push("pera")

//objeto
const usuario = {
    nombre: "jerel",
    apellido: "posada",
    password: "no me lo se"
}

// funcion

function sumar(a:number, b:number): number{
    return a+b
}


//El ? se utiliza para indicar que es un parametro opcional
function presentar (nombre:string, cargo?: string){
    if(cargo){
        return `${nombre} - ${cargo}`
    }

    return (nombre)
}

// funcion flecha

const multiplicar = (a: number, b: number): number =>{
    return a*b
}

// si solo hay una linea de retrno
const dividir =(a:number, b:number): number=> a%b

//estructura del switch
// util cuando tenemos muchos casos posibles para una misma variable

let diaSemana = 3
switch(diaSemana){
    case 1:
        console.log("Lunes");
        break;
    case 2:
        console.log("Martes");
        break;
    case 3:
        console.log("Miercoles");
        break;
    case 4:
        console.log("Jueves");
        break;
    case 5:
        console.log("Viernes");
        break;
    case 6:
        console.log("Sabado");
        break;
    case 6:
        console.log("Domingo");
        break;
        default: 
        console.log("el dia no es valido")
}