let imagens = [
    'borboleta-bonita.jpg',
    'mulher.jpg',
    'outubro.jpg'
];

let indiceAtualListaImagens = 0;

function exibirImagem() {
    let imagemCarrosel = document.getElementById('img-carrosel');
    if (!imagemCarrosel) {
        console.error('Elemento img-carrosel não encontrado!');
        return;
    }
    console.log('Exibindo imagem:', imagens[indiceAtualListaImagens]);
    imagemCarrosel.src = imagens[indiceAtualListaImagens];
}

function proximaImagem() {
    indiceAtualListaImagens++;
    if (indiceAtualListaImagens >= imagens.length) {
        indiceAtualListaImagens = 0;
    }
    exibirImagem();
}

exibirImagem();

setInterval(proximaImagem, 4000);
