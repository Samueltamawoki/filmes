//criação JSON

var json1 = `{
    "id": 1,
    "titulo": "Superman",
    "ano": "2025",
    "sinopse": "Superman embarca em uma jornada para reconciliar sua herança kryptoniana com sua criação humana.",
    "duracao": "2h 9m",
    "imagem": "<img src='img/filmes_17633_superman2025.png'>",
    "link": "https://nirvana.com",


    "id2": 2,
    "titulo2": "Quarteto Fantástico",
    "ano2": "2025",
    "sinopse2": "Um grupo de astronautas passa por uma tempestade cósmica durante seu voo experimental. Ao retornar à Terra, os tripulantes descobrem que possuem novas e bizarras habilidades. Reed Richards pode esticar seu corpo. Sua noiva, Susan Storm, ganha a habilidade de se tornar invisível. Seu irmão mais novo, Johnny Storm, adquiriu o poder de controlar o fogo e voar. Já o piloto Ben Grimm foi transformado em um monstro rochoso. Ao tentar compreender seus poderes, eles têm que lidar com novas ameaças.",
    "duracao2": "1h 55m",
    "imagem2": "<img src='img/4.webp'>",
    "link2": "https://nirvana.com",

    "id3": 3,
    "titulo3": "Jurassic World: Recomeço",
    "ano3": "2025",
    "sinopse3": "Agentes habilidosos viajam para uma instalação de pesquisa em uma ilha para obter DNA que pode salvar vidas de dinossauros. À medida que a missão ultrassecreta se torna cada vez mais perigosa, eles logo fazem uma descoberta sinistra e chocante que tem sido escondida do mundo por décadas.",
    "duracao3": "2h 13m",
    "imagem3": "<img src='img/ju.webp'>",
    "link3": "https://nirvana.com",

    "id4": 4,
    "titulo4": "Pecadores",
    "ano4": "2025",
    "sinopse4": "Dois irmãos gêmeos tentam deixar suas vidas problemáticas para trás e retornam à sua cidade natal para recomeçar. Lá, eles descobrem que um mal ainda maior está à espreita para recebê-los de volta.",
    "duracao4": "2h 17m",
    "imagem4": "<img src='img/Pecadores.jpeg'>",
    "link4": "https://nirvana.com",


    "id5": 5,
    "titulo5": "Karatê Kid: Lendas",
    "ano5": "2025",
    "sinopse5": "Li Fong, um prodígio do kung fu, se muda para Nova York com a mãe. Ele tenta ficar longe de brigas enquanto se adapta ao novo país, mas sua paixão pelo combate o leva a se inscrever em um torneio de artes marciais. Para treinar para o desafio, ele conta com a ajuda dos mestres Han e Daniel LaRusso, unindo dois estilos em um para o confronto definitivo.",
    "duracao5": "1h 34m",
    "imagem5": "<img src='img/ka.jpg'>",
    "link5": "https://nirvana.com"
}`;


//converter o texto STRING para JSON
var dados1 = JSON.parse(json1)

//Criar variavel para o link
var link = `<a href="${dados1.link}">Visite nosso site</a>`;

//front-end
function apertar1(){
    document.getElementById('imagem').innerHTML = dados1.imagem
    document.getElementById('titulo').innerHTML = dados1.titulo
    document.getElementById('ano').innerHTML = dados1.ano
    document.getElementById('sinopse').innerHTML = dados1.sinopse
    document.getElementById('duracao').innerHTML = dados1.duracao
}

function apertar2(){
    document.getElementById('imagem').innerHTML = dados1.imagem2
    document.getElementById('titulo').innerHTML = dados1.titulo2
    document.getElementById('ano').innerHTML = dados1.ano2
    document.getElementById('sinopse').innerHTML = dados1.sinopse2
    document.getElementById('duracao').innerHTML = dados1.duracao2
}

function apertar3(){
    document.getElementById('imagem').innerHTML = dados1.imagem3
    document.getElementById('titulo').innerHTML = dados1.titulo3
    document.getElementById('ano').innerHTML = dados1.ano3
    document.getElementById('sinopse').innerHTML = dados1.sinopse3
    document.getElementById('duracao').innerHTML = dados1.duracao3
}

function apertar4(){
    document.getElementById('imagem').innerHTML = dados1.imagem4
    document.getElementById('titulo').innerHTML = dados1.titulo4
    document.getElementById('ano').innerHTML = dados1.ano4
    document.getElementById('sinopse').innerHTML = dados1.sinopse4
    document.getElementById('duracao').innerHTML = dados1.duracao4
}

function apertar5(){
    document.getElementById('imagem').innerHTML = dados1.imagem5
    document.getElementById('titulo').innerHTML = dados1.titulo5
    document.getElementById('ano').innerHTML = dados1.ano5
    document.getElementById('sinopse').innerHTML = dados1.sinopse5
    document.getElementById('duracao').innerHTML = dados1.duracao5
}

console.log(dados1)



