function crearElemento(tag) {
    return document.createElement(tag)
}

function crearTagConTexto(tag, texto) {
    var elemento = crearElemento(tag)
    elemento.innerText = texto
    return elemento
}

function crearImagen(src, alt) {
    var img = crearElemento('img')
    img.src = src
    img.alt = alt
    return img
}

function adicionarTagAContenedor(hijo, padre) {
    padre.appendChild(hijo)
}