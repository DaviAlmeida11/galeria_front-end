'use strict'
function  criarImagem(imagem){
    const galeria = document.getElementById('galeria')
    const img = document.createElement('img')
    img.src = imagem.url

galeria.appendChild(img)

}

function carregarImagens (){
const imagens = [
        {
          nome: 'HunterxHunter1',
          url: './img/1.jpeg'
        },
        {
          nome: 'HunterxHunter2',
          url: './img/2.jpeg'
        },
        {
          nome: 'HunterxHunter3',
          url: './img/3.jpeg'
        },
        {
          nome: 'HunterxHunter4',
          url: './img/4.jpeg'
        },
        {
          nome: 'HunterxHunter5',
          url: './img/5.jpeg'
        },
        {
          nome: 'HunterxHunter6',
          url: './img/6.jpeg'
        },
        {
          nome: 'HunterxHunter7',
          url: './img/7.jpeg'
        },
        {
          nome: 'HunterxHunter8',
          url: './img/8.jpeg'
        },
        {
          nome: 'HunterxHunter9',
          url: './img/9.jpeg'
        },
        {
            nome: 'HunterxHunter10',
            url: './img/10.jpeg'
          }
      ]

imagens.forEach(criarImagem)
}
carregarImagens()