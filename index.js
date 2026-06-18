const alunos = [
    { nome: "levi", nota: 9 },
    { nome: "caio", nota: 5 },
    { nome: "jessica", nota: 8 },
    { nome: "leticia", nota: 4 },
    { nome: "marcelo", nota: 6 }
];

const alunosAprovados = listaAlunos =>
    listaAlunos.filter(aluno => aluno.nota >= 6);

console.log(alunosAprovados(alunos));