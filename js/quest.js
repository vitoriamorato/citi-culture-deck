
// ===================================
// CULTURE QUEST — DESAFIOS
// ===================================

const desafiosQuest = [

    {
        titulo: "Conhecendo o CITi",
        valor: "PERTENCIMENTO",

        introducao: "Toda jornada começa com a descoberta de um novo ambiente.",

        situacao: "Você acabou de entrar no CITi e percebe que ainda não conhece bem as pessoas, os projetos e a dinâmica da empresa. O que faria para começar a se integrar?",

        alternativas: [
            {
                texto: "Esperaria alguém me chamar para participar das atividades.",
                feedback: "Esperar pode fazer você perder oportunidades de conexão. Pertencer também envolve iniciativa: perguntar, participar e demonstrar curiosidade.",
                resultado: "Uma oportunidade de iniciativa"
            },
            {
                texto: "Procuraria conhecer pessoas, participar das atividades e entender como posso contribuir.",
                feedback: "Ótima escolha! Construir pertencimento envolve iniciativa, curiosidade e disposição para participar da comunidade.",
                resultado: "Escolha alinhada à cultura"
            },
            {
                texto: "Focaria apenas nas minhas tarefas para aprender primeiro.",
                feedback: "Aprender suas tarefas é importante, mas conhecer as pessoas e o contexto também faz parte da experiência. Cultura é construída nas relações.",
                resultado: "Uma oportunidade de conexão"
            }
        ],

        melhorResposta: 1,
        wiki: "colaborar"
    },

    {
        titulo: "Obcecados por Vencer",
        valor: "NOSSO VALOR 01",

        introducao: "Resultados importantes exigem ambição e trabalho coletivo.",

        situacao: "Sua equipe recebe um desafio difícil e percebe que talvez não consiga alcançar o resultado esperado dentro do prazo. Qual seria sua atitude?",

        alternativas: [
            {
                texto: "Reduziria a ambição da equipe para evitar qualquer risco.",
                feedback: "Reconhecer limites é importante, mas desistir do desafio antes de explorar possibilidades pode impedir grandes resultados.",
                resultado: "Uma oportunidade de protagonismo"
            },
            {
                texto: "Ignoraria as dificuldades e cobraria resultados de todos.",
                feedback: "Buscar resultados não significa ignorar as dificuldades ou desconsiderar as pessoas. A ambição precisa caminhar com estratégia e colaboração.",
                resultado: "Uma oportunidade de equilíbrio"
            },
            {
                texto: "Reavaliaria a estratégia com a equipe e buscaria alternativas para alcançar o melhor resultado possível.",
                feedback: "Muito bem! Ser obcecado por vencer significa encarar desafios, buscar soluções e mobilizar a equipe em direção aos resultados.",
                resultado: "Escolha alinhada à cultura"
            }
        ],

        melhorResposta: 2,
        wiki: "colaborar"
    },

    {
        titulo: "Obcecados por Entregar",
        valor: "NOSSO VALOR 02",

        introducao: "Uma entrega de qualidade exige responsabilidade.",

        situacao: "Você percebe que uma entrega importante está próxima do prazo, mas identificou um problema que pode comprometer a qualidade do resultado. O que faria?",

        alternativas: [
            {
                texto: "Entregaria mesmo assim, sem comunicar o problema.",
                feedback: "Cumprir prazos importa, mas esconder um problema pode comprometer a confiança e o resultado final.",
                resultado: "Uma oportunidade de responsabilidade"
            },
            {
                texto: "Comunicaria o problema, avaliaria alternativas e alinharia com a equipe a melhor solução.",
                feedback: "Excelente! Entregar envolve transparência, compromisso com a qualidade e responsabilidade sobre o impacto do trabalho.",
                resultado: "Escolha alinhada à cultura"
            },
            {
                texto: "Esperaria alguém perceber o problema e tomar uma decisão.",
                feedback: "Identificar um problema também significa assumir responsabilidade para encaminhá-lo. A iniciativa faz diferença.",
                resultado: "Uma oportunidade de iniciativa"
            }
        ],

        melhorResposta: 1,
        wiki: "feedback"
    },

    {
        titulo: "Obcecados por Aprender",
        valor: "NOSSO VALOR 03",

        introducao: "Evoluir exige curiosidade e abertura para novas perspectivas.",

        situacao: "Durante um projeto, você recebe um feedback apontando algo que poderia melhorar. Sua primeira reação é discordar. Como lidaria com a situação?",

        alternativas: [
            {
                texto: "Escutaria os argumentos, pediria exemplos e avaliaria o que posso melhorar.",
                feedback: "Muito bem! Aprender exige abertura para ouvir, refletir e transformar informações em desenvolvimento.",
                resultado: "Escolha alinhada à cultura"
            },
            {
                texto: "Ignoraria o feedback porque acredito que minha maneira de trabalhar está correta.",
                feedback: "Ter confiança é importante, mas deixar de considerar outras perspectivas pode limitar seu desenvolvimento.",
                resultado: "Uma oportunidade de aprendizado"
            },
            {
                texto: "Aceitaria tudo imediatamente, mesmo sem compreender os pontos apresentados.",
                feedback: "Estar aberto a aprender não significa concordar automaticamente. Perguntar e compreender também fazem parte do processo.",
                resultado: "Uma oportunidade de reflexão"
            }
        ],

        melhorResposta: 0,
        wiki: "feedback"
    },

    {
        titulo: "Eu sou o CITi, o CITi sou eu",
        valor: "NOSSO VALOR 04",

        introducao: "A cultura também aparece nas pequenas atitudes.",

        situacao: "Você percebe que uma pessoa nova está com dificuldade para acompanhar uma atividade e parece estar isolada do restante da equipe. O que faria?",

        alternativas: [
            {
                texto: "Deixaria a situação como está, pois a integração é responsabilidade da liderança.",
                feedback: "A liderança tem um papel importante, mas a cultura é construída por todas as pessoas. Pequenas atitudes também criam pertencimento.",
                resultado: "Uma oportunidade de protagonismo"
            },
            {
                texto: "Ajudaria a pessoa, explicaria o que fosse necessário e a incluiria nas conversas.",
                feedback: "Excelente! Quando cada pessoa contribui para um ambiente acolhedor, ela ajuda a construir a cultura que representa o CITi.",
                resultado: "Escolha alinhada à cultura"
            },
            {
                texto: "Resolveria a atividade sozinho para evitar atrasos.",
                feedback: "Resolver rapidamente pode parecer eficiente, mas incluir e desenvolver outras pessoas também fortalece o coletivo.",
                resultado: "Uma oportunidade de colaboração"
            }
        ],

        melhorResposta: 1,
        wiki: "colaborar"
    },

    {
        titulo: "Cultura em movimento",
        valor: "DESAFIO FINAL",

        introducao: "Conhecer os valores é apenas o começo. O próximo passo é praticá-los.",

        situacao: "Sua equipe está organizando uma atividade coletiva. Surgem ideias diferentes, algumas pessoas estão sobrecarregadas e o prazo está chegando. Como você contribuiria?",

        alternativas: [
            {
                texto: "Defenderia apenas minha ideia e deixaria cada pessoa resolver sua parte.",
                feedback: "Ter iniciativa é importante, mas uma atividade coletiva exige escuta, alinhamento e responsabilidade compartilhada.",
                resultado: "Uma oportunidade de colaboração"
            },
            {
                texto: "Buscaria ouvir as pessoas, reorganizar prioridades e colaborar para que todos avancem juntos.",
                feedback: "Excelente! Essa atitude conecta diferentes dimensões da cultura: colaboração, entrega, aprendizado e pertencimento.",
                resultado: "Escolha alinhada à cultura"
            },
            {
                texto: "Assumiria todas as tarefas para garantir que tudo fosse concluído.",
                feedback: "A disposição para ajudar é positiva, mas centralizar tudo pode sobrecarregar você e impedir a participação das outras pessoas.",
                resultado: "Uma oportunidade de equilíbrio"
            }
        ],

        melhorResposta: 1,
        wiki: "colaborar"
    }

];


// ===================================
// CULTURE QUEST — ELEMENTOS
// ===================================

const botoesDesafio = document.querySelectorAll(".iniciar-desafio");

const painelDesafio = document.getElementById("painel-desafio-quest");

const botaoFecharDesafio = document.getElementById("fechar-desafio-quest");

const tituloDesafio = document.getElementById("titulo-desafio");

const introducaoDesafio = document.getElementById("introducao-desafio");

const situacaoDesafio = document.getElementById("situacao-desafio");

const etiquetaDesafio = document.getElementById("etiqueta-desafio");

const alternativasDesafio = document.getElementById("alternativas-desafio");

const feedbackDesafio = document.getElementById("feedback-desafio");

const textoFeedbackDesafio = document.getElementById("texto-feedback-desafio");

const botaoConcluirDesafio = document.getElementById("concluir-desafio");

const barraProgresso = document.getElementById("progresso-quest");

const textoProgresso = document.getElementById("texto-progresso-quest");

let desafioAtual = null;
let respostaSelecionada = null;


// ===================================
// CULTURE QUEST — PROGRESSO SALVO
// ===================================

const chaveProgressoQuest = "citiQuestProgresso";

let etapasConcluidas = [];

try {
    etapasConcluidas = JSON.parse(
        localStorage.getItem(chaveProgressoQuest)
    ) || [];
} catch (erro) {
    etapasConcluidas = [];
}


// ===================================
// CULTURE QUEST — ATUALIZAR PROGRESSO
// ===================================

function atualizarProgressoQuest() {

    const quantidade = etapasConcluidas.length;

    barraProgresso.value = quantidade;

    textoProgresso.textContent =
        quantidade + " de " + desafiosQuest.length +
        " etapas concluídas";

    desafiosQuest.forEach(function (desafio, indice) {

        const card = document.querySelector(
            '.card-quest[data-etapa="' + indice + '"]'
        );

        const status = card.querySelector(".status-quest");

        const botao = card.querySelector(".iniciar-desafio");

        if (etapasConcluidas.includes(indice)) {

            status.textContent = "Concluído ✓";

            card.classList.add("quest-concluido");

            botao.textContent = "Refazer desafio ↻";

        } else {

            status.textContent = "Não iniciado";

            card.classList.remove("quest-concluido");

            botao.textContent = "Começar desafio →";

        }

    });

}


// ===================================
// CULTURE QUEST — ABRIR DESAFIO
// ===================================

function abrirDesafio(indice) {

    desafioAtual = indice;

    respostaSelecionada = null;

    const desafio = desafiosQuest[indice];

    etiquetaDesafio.textContent =
        "CULTURE QUEST · " + desafio.valor;

    tituloDesafio.textContent = desafio.titulo;

    introducaoDesafio.textContent = desafio.introducao;

    situacaoDesafio.textContent = desafio.situacao;

    alternativasDesafio.innerHTML = "";

    feedbackDesafio.hidden = true;

    desafio.alternativas.forEach(function (alternativa, posicao) {

        const botao = document.createElement("button");

        botao.type = "button";

        botao.className = "alternativa-quest";

        botao.textContent =
            String.fromCharCode(65 + posicao) + ". " +
            alternativa.texto;

        botao.addEventListener("click", function () {

            selecionarResposta(posicao);

        });

        alternativasDesafio.appendChild(botao);

    });

    painelDesafio.hidden = false;

    painelDesafio.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// ===================================
// CULTURE QUEST — SELECIONAR RESPOSTA
// ===================================

function selecionarResposta(posicao) {

    if (respostaSelecionada !== null) return;

    respostaSelecionada = posicao;

    const desafio = desafiosQuest[desafioAtual];

    const alternativa = desafio.alternativas[posicao];

    const botoes = alternativasDesafio.querySelectorAll("button");

    botoes.forEach(function (botao, indice) {

        botao.disabled = true;

        if (indice === posicao) {

            botao.classList.add("alternativa-selecionada");

        }

    });

    textoFeedbackDesafio.textContent = alternativa.feedback;

    feedbackDesafio.hidden = false;

    if (posicao === desafio.melhorResposta) {

        textoFeedbackDesafio.textContent =
            "✓ " + alternativa.feedback;

    } else {

        textoFeedbackDesafio.textContent =
            "💡 " + alternativa.feedback;

    }

}


// ===================================
// CULTURE QUEST — BOTÕES DOS DESAFIOS
// ===================================

botoesDesafio.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const indice = Number(botao.dataset.etapa);

        abrirDesafio(indice);

    });

});


// ===================================
// CULTURE QUEST — CONCLUIR ETAPA
// ===================================

botaoConcluirDesafio.addEventListener("click", function () {

    if (desafioAtual === null || respostaSelecionada === null) {
        return;
    }

    if (!etapasConcluidas.includes(desafioAtual)) {

        etapasConcluidas.push(desafioAtual);

    }

    localStorage.setItem(
        chaveProgressoQuest,
        JSON.stringify(etapasConcluidas)
    );

    atualizarProgressoQuest();

    painelDesafio.hidden = true;

    respostaSelecionada = null;

    desafioAtual = null;

});


// ===================================
// CULTURE QUEST — FECHAR DESAFIO
// ===================================

botaoFecharDesafio.addEventListener("click", function () {

    painelDesafio.hidden = true;

    respostaSelecionada = null;

    desafioAtual = null;

});


// ===================================
// CULTURE QUEST — CONEXÃO COM A WIKI
// ===================================

const botaoIrWiki = document.getElementById("ir-quest-artigo");

if (botaoIrWiki) {

    botaoIrWiki.addEventListener("click", function () {

        document.getElementById("quest").scrollIntoView({
            behavior: "smooth"
        });

    });

}


// ===================================
// CULTURE QUEST — INICIALIZAÇÃO
// ===================================

atualizarProgressoQuest();
