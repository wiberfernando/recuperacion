let alumnos = [
    {nombre: "juan", nota: 5},
    {nombre: "maria", nota: 9},
    {nombre: "pedro", nota: 7}
];

let aprobado = alumnos.find(alunmo => alunmo.nota >= 6);

console.log(aprobado)