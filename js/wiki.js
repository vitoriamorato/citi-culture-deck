
// ===================================
// CITi WIKI — BASE DE ARTIGOS
// ===================================

const artigosWiki = {

    colaborar: {
        categoria: "TRABALHANDO JUNTOS",
        titulo: "O que significa colaborar além da minha área?",
        paragrafos: [
            "Colaborar não significa apenas executar tarefas em conjunto. Significa compartilhar conhecimentos, ouvir perspectivas diferentes e entender como o trabalho de cada pessoa contribui para um resultado coletivo.",
            "Na prática, isso envolve procurar outras áreas quando precisar de ajuda, compartilhar informações importantes e reconhecer que uma boa solução pode surgir de diferentes pontos de vista.",
            "Para colocar em prática: antes de tomar uma decisão que afeta outras pessoas, converse com quem também será impactado. Colaboração começa com comunicação."
        ],
        quest: 5
    },

    feedback: {
        categoria: "FEEDBACK E RELAÇÕES",
        titulo: "Como transformar feedback em aprendizado?",
        paragrafos: [
            "Feedback é uma oportunidade de compreender como nossas atitudes e entregas são percebidas por outras pessoas.",
            "Um bom feedback precisa ser respeitoso, específico e orientado ao desenvolvimento. Receber uma crítica não significa que todo o seu trabalho foi ruim, assim como oferecer uma sugestão não significa desvalorizar alguém.",
            "Para colocar em prática: escute antes de responder, procure entender os exemplos apresentados e transforme a conversa em uma ação concreta de melhoria."
        ],
        quest: 3
    },

    ia: {
        categoria: "APRENDIZADO E INOVAÇÃO",
        titulo: "Inteligência artificial: aprender é responsabilidade de todos",
        paragrafos: [
            "A inteligência artificial pode ampliar nossas possibilidades de criação, análise e produtividade. Mas utilizar uma ferramenta não substitui a necessidade de compreender o problema.",
            "O uso responsável exige pensamento crítico: confira informações, proteja dados, reconheça limitações e avalie se o resultado realmente atende ao objetivo.",
            "Para colocar em prática: utilize a tecnologia como apoio ao seu raciocínio, não como substituta da sua responsabilidade sobre o que está sendo entregue."
        ],
        quest: 3
    }

};


// ===================================
// CITi WIKI — ELEMENTOS
// ===================================

const buscaWiki = document.getElementById("busca-wiki");

const filtroWiki = document.getElementById("filtro-wiki");

const botoesCategoriaWiki = document.querySelectorAll(".categoria-wiki");

const cardsWiki = document.querySelectorAll(".card-artigo-wiki");

const mensagemWiki = document.getElementById("mensagem-wiki");

const modalArtigoWiki = document.getElementById("modal-artigo-wiki");

const botaoFecharArtigo = document.getElementById("fechar-artigo-wiki");

const categoriaArtigo = document.getElementById("categoria-artigo-wiki");

const tituloArtigo = document.getElementById("titulo-artigo-wiki");

const conteudoArtigo = document.getElementById("conteudo-artigo-wiki");

const botaoIrQuest = document.getElementById("ir-quest-artigo");

let artigoAtual = null;


// ===================================
// CITi WIKI — FILTRAR ARTIGOS
// ===================================

function filtrarWiki() {

    const textoBusca = buscaWiki.value.toLowerCase().trim();

    const categoriaSelecionada = filtroWiki.value;

    let quantidadeEncontrada = 0;

    cardsWiki.forEach(function (card) {

        const categoria = card.dataset.categoria;

        const textoCard = card.textContent.toLowerCase();

        const correspondeCategoria =
            categoriaSelecionada === "todos" ||
            categoria === categoriaSelecionada;

        const correspondeBusca =
            textoCard.includes(textoBusca);

        if (correspondeCategoria && correspondeBusca) {

            card.style.display = "block";
            quantidadeEncontrada++;

        } else {

            card.style.display = "none";

        }

    });

    mensagemWiki.hidden = quantidadeEncontrada > 0;

}


// ===================================
// CITi WIKI — BUSCA E FILTROS
// ===================================

buscaWiki.addEventListener("input", filtrarWiki);

filtroWiki.addEventListener("change", function () {

    botoesCategoriaWiki.forEach(function (botao) {
        botao.classList.toggle(
            "ativa",
            botao.dataset.categoria === filtroWiki.value
        );
    });

    filtrarWiki();

});


botoesCategoriaWiki.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const categoria = botao.dataset.categoria;

        filtroWiki.value = categoria;

        botoesCategoriaWiki.forEach(function (outroBotao) {
            outroBotao.classList.remove("ativa");
        });

        botao.classList.add("ativa");

        filtrarWiki();

    });

});


// ===================================
// CITi WIKI — ABRIR ARTIGO
// ===================================

function abrirArtigo(chave) {

    const artigo = artigosWiki[chave];

    if (!artigo) return;

    artigoAtual = chave;

    categoriaArtigo.textContent = artigo.categoria;

    tituloArtigo.textContent = artigo.titulo;

    conteudoArtigo.innerHTML = "";

    artigo.paragrafos.forEach(function (paragrafo) {

        const texto = document.createElement("p");

        texto.textContent = paragrafo;

        conteudoArtigo.appendChild(texto);

    });

    modalArtigoWiki.style.display = "flex";

}


document.querySelectorAll(".abrir-artigo-wiki").forEach(function (botao) {

    botao.addEventListener("click", function () {

        abrirArtigo(botao.dataset.artigo);

    });

});


// ===================================
// CITi WIKI — FECHAR ARTIGO
// ===================================

botaoFecharArtigo.addEventListener("click", function () {

    modalArtigoWiki.style.display = "none";

});


modalArtigoWiki.addEventListener("click", function (evento) {

    if (evento.target === modalArtigoWiki) {

        modalArtigoWiki.style.display = "none";

    }

});


// ===================================
// CITi WIKI — CONEXÃO COM QUEST
// ===================================

botaoIrQuest.addEventListener("click", function () {

    modalArtigoWiki.style.display = "none";

    document.getElementById("quest").scrollIntoView({
        behavior: "smooth"
    });

});


// ===================================
// CITi WIKI — TECLA ESC
// ===================================

document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {

        modalArtigoWiki.style.display = "none";

    }

});


// ===================================
// CITi WIKI — INICIALIZAÇÃO
// ===================================

filtrarWiki();
