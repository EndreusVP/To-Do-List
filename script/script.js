//variaveis
let item = document.querySelector("#item")
let lista = document.querySelector("#lista")

//chamando botao
const bntAdicionar = document.querySelector("form button")

let ToDoList = []

//adicionando itens a lista
bntAdicionar.addEventListener("click", function (e) {
    //tirando o padrao do botao
    e.preventDefault()

    //colocando valores no array
    ToDoList.push(item.value)
    //puxando o ultimo item do array
    const ultimoItem = ToDoList.at(-1)

    lista.innerHTML += `<li>${ultimoItem} <button onclick="remover(this)">remover</button></li>`

    item.value = ""

})

//removendo item
function remover(botao) {
    const li = botao.parentElement
    li.remove()

    const texto = li.firstChild.textContent.trim()
    ToDoList = ToDoList.filter(tarefa => tarefa !==texto)
}
