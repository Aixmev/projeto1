let alunos = prompt("Digite o número de alunos:")
let alunosp = prompt("Digite o número de alunos PCD:")

function calcular(){
    let alunospc = alunosp / alunos * 100;
    alert(alunospc.toFixed(1) + "%")
}