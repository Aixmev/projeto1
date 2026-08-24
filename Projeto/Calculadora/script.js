let viagem = prompt("Digite a distância:")
let consumo = prompt("Digite o consumo por kilomêtro:")
let preco = prompt("Digite o preço médio:")
let pessoas = prompt("Digite o número de pessoas:")

function calcular(){
    let consumoT = (viagem * consumo * preco)
    let precoF = (viagem * consumo * preco / pessoas)
    alert(consumoT)
    alert(precoF)
}