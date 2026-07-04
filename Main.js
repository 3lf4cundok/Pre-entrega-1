alert("Programa notas y promedio");
const nombreA = prompt("Ingrese el nombre del nlumno");
alert("Ingrese 3 Notas");
let nota1 = Number(prompt("Ingrese primera nota del alumno: " + nombreA));
let nota2 = Number(prompt("Ingrese segunda nota del alumno: " + nombreA));
let nota3 = Number(prompt("Ingrese tercera nota del alumno: " + nombreA));

let promedio = (nota1 + nota2 + nota3) / 3;

alert("Mire los resultados por consola");

console.log(
  "Alumno: " +
    nombreA +
    "\n" +
    "Notas: " +
    nota1 +
    " " +
    nota2 +
    " " +
    nota3 +
    "\n" +
    "Proemdio: " +
    promedio.toFixed(2),
);
