const button = document.querySelector("button")
const preco = document.getElementById("preco")
const quantidade = document.getElementById("quantidade")
const dinheiro =  document.getElementById("dinheiro")
const resultado = document.getElementById("resultado")

button.addEventListener("click", calcularTroco)

function calcularTroco(){
    const valor = preco.ValueAsNumber

    const quantidadeComprada = quantidadeComprada.ValueAsNumber

    const dinheiroRecebido  = dinheiroRecebido.ValueAsNumber


const total = valor * quantidadeComprada

if(dinheiroRecebido >= total){
 const troco = dinheiroRecebido-total

resultado.textContent = 'troco = R$ ${troco.toFixed(2)}'

} else{
    const faltam = total-dinheiroRecebido

    resultado.textContent = 'dinheiro insuficiente.faltam R$ ${faltam.toFixed(2)}'
}

preco.value = ""
quantidade.value =""
dinheiro.value =""
}
