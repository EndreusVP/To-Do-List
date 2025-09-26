let item = document.querySelector("#item")
let lista = document.querySelector("#lista")
const bntAdicionar = document.querySelector("form button")
document.querySelector("remover").onclick = remover_item

bntAdicionar.addEventListener("click", function (e) {
    e.preventDefault()

    lista.innerHTML += `<li>${item.value}<button id="remover">remover</button></li>`
})

function remover_item() {
    lista.innerHTML -= ""

}
