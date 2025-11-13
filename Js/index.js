var url = "https://dragonball-api.com/api/characters"

function cargar() {
    fetch(url)
        .then(r => r.json())
        .then(d => mostrar(d.items))
        .catch(() => {
            var lista = document.getElementById("listaPersonajes")
            lista.innerHTML = "";
            var error = crearTagConTexto('p', 'Error')
            adicionarTagAContenedor(error, lista)
        })
}

function mostrar(personajes) {
    var contenedor = document.getElementById("listaPersonajes")
    contenedor.innerHTML = ""
    personajes.forEach(p => {
        var card = crearElemento('div')
        card.className = 'card'
        var img = crearImagen(p.image, p.name)
        var nombre = crearTagConTexto('h3', p.name)
        var ki = crearTagConTexto('p', 'Ki: ' + p.ki)
        adicionarTagAContenedor(img, card)
        adicionarTagAContenedor(nombre, card)
        adicionarTagAContenedor(ki, card)
        card.onclick = function() {
            location.href = "personaje.html?id=" + p.id
        }
        adicionarTagAContenedor(card, contenedor)
    })
}

window.onload = cargar