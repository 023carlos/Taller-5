var urlBase = "https://dragonball-api.com/api/characters/"

function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search)
    return urlParams.get(param)
}

function cargar() {
    var id = getQueryParam('id')
    if (!id) {
        var contenedor = document.getElementById("detallePersonaje")
        contenedor.innerHTML = "";
        var error = crearTagConTexto('p', 'ID no proporcionado')
        adicionarTagAContenedor(error, contenedor)
        return;
    }
    var url = urlBase + id
    fetch(url)
        .then(r => r.json())
        .then(d => mostrar(d))
        .catch(() => {
            var contenedor = document.getElementById("detallePersonaje")
            contenedor.innerHTML = "";
            var error = crearTagConTexto('p', 'Error al cargar el personaje')
            adicionarTagAContenedor(error, contenedor);
        });
}

function mostrar(personaje) {
    var contenedor = document.getElementById("detallePersonaje")
    contenedor.innerHTML = ""
    var card = crearElemento('div')
    card.className = 'card-detalle'
    var img = crearImagen(personaje.image, personaje.name)
    var nombre = crearTagConTexto('h2', personaje.name)
    var ki = crearTagConTexto('p', 'Ki: ' + personaje.ki)
    var maxKi = crearTagConTexto('p', 'Max Ki: ' + personaje.maxKi)
    var race = crearTagConTexto('p', 'Race: ' + personaje.race)
    var gender = crearTagConTexto('p', 'Gender: ' + personaje.gender)
    var description = crearTagConTexto('p', personaje.description)
    adicionarTagAContenedor(img, card)
    adicionarTagAContenedor(nombre, card)
    adicionarTagAContenedor(ki, card)
    adicionarTagAContenedor(maxKi, card)
    adicionarTagAContenedor(race, card)
    adicionarTagAContenedor(gender, card)
    adicionarTagAContenedor(description, card)
    adicionarTagAContenedor(card, contenedor)
}

window.onload = cargar