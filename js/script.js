
 // ===================================
// CITi CALENDAR — ELEMENTOS DO HTML
// ===================================

const filtroEventos = document.getElementById("filtro-eventos");

const listaEventos = document.querySelector(".lista-eventos");

const botaoMesAnterior = document.getElementById("mes-anterior");
const botaoMesProximo = document.getElementById("mes-proximo");
const textoMesAtual = document.getElementById("mes-atual");


// ===================================
// CITi CALENDAR — CONFIGURAÇÃO
// ===================================

let mesAtual = 0;
let anoAtual = 2027;

const nomesMeses = [
    "Janeiro", "Fevereiro", "Março",
    "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro",
    "Outubro", "Novembro", "Dezembro"
];

const nomesMesesCurtos = [
    "JAN", "FEV", "MAR", "ABR",
    "MAI", "JUN", "JUL", "AGO",
    "SET", "OUT", "NOV", "DEZ"
];

const categorias = {
    integracao: "INTEGRAÇÃO E PERTENCIMENTO",
    aprendizado: "APRENDIZADO E CAPACITAÇÃO",
    pessoas: "PESSOAS E DESENVOLVIMENTO",
    projetos: "PROJETOS E CONQUISTAS",
    movimento: "MOVIMENTO EMPRESA JÚNIOR",
    celebracoes: "CELEBRAÇÕES E MOMENTOS ESPECIAIS"
};


// ===================================
// CITi CALENDAR — ARMAZENAMENTO
// ===================================

const chaveArmazenamento = "citiEventos";

let eventosSalvos = [];

try {
    eventosSalvos = JSON.parse(
        localStorage.getItem(chaveArmazenamento)
    ) || [];
} catch (erro) {
    eventosSalvos = [];
}


// ===================================
// CITi CALENDAR — FILTRO
// ===================================

function atualizarEventos() {

    const eventos = document.querySelectorAll(".evento");

    eventos.forEach(function (evento) {

        const mesEvento = Number(evento.dataset.mes);
        const anoEvento = Number(evento.dataset.ano);
        const categoriaEvento = evento.dataset.categoria;

        const mesmoMes =
            mesEvento === mesAtual &&
            anoEvento === anoAtual;

        const mesmaCategoria =
            filtroEventos.value === "todos" ||
            categoriaEvento === filtroEventos.value;

        evento.style.display =
            mesmoMes && mesmaCategoria ? "flex" : "none";

    });

}


// ===================================
// CITi CALENDAR — ATUALIZAR MÊS
// ===================================

function atualizarMes() {

    textoMesAtual.textContent =
        nomesMeses[mesAtual] + " " + anoAtual;

    atualizarEventos();

}


// ===================================
// CITi CALENDAR — NAVEGAÇÃO
// ===================================

botaoMesProximo.addEventListener("click", function () {

    mesAtual++;

    if (mesAtual > 11) {
        mesAtual = 0;
        anoAtual++;
    }

    atualizarMes();

});


botaoMesAnterior.addEventListener("click", function () {

    mesAtual--;

    if (mesAtual < 0) {
        mesAtual = 11;
        anoAtual--;
    }

    atualizarMes();

});


filtroEventos.addEventListener("change", function () {
    atualizarEventos();
});


// ===================================
// CITi CALENDAR — JANELA DE DETALHES
// ===================================

const modal = document.getElementById("modal-evento");

const botaoFechar = document.getElementById("fechar-modal");

const tituloModal = document.getElementById("modal-titulo");
const categoriaModal = document.getElementById("modal-categoria");
const descricaoModal = document.getElementById("modal-descricao");
const dataModal = document.getElementById("modal-data");
const horarioModal = document.getElementById("modal-horario");
const localModal = document.getElementById("modal-local");
const responsavelModal = document.getElementById("modal-responsavel");


function abrirDetalhes(evento) {

    const titulo = evento.querySelector("h4").textContent;

    const categoria = evento.querySelector(
        ".informacoes-evento span"
    ).textContent;

    const descricao = evento.querySelector(
        ".informacoes-evento p"
    ).textContent;

    const data = evento.dataset.dataExibicao ||
        evento.querySelector(".data-evento")
            .textContent.replace(/\s+/g, " ").trim();

    tituloModal.textContent = titulo;
    categoriaModal.textContent = categoria;
    descricaoModal.textContent = descricao;
    dataModal.textContent = data;

    horarioModal.textContent = evento.dataset.horario || "A definir";
    localModal.textContent = evento.dataset.local || "A definir";
    responsavelModal.textContent = evento.dataset.responsavel || "A definir";

    modal.style.display = "flex";

}


// Um único comando reconhece eventos antigos e novos.

listaEventos.addEventListener("click", function (clique) {

    const evento = clique.target.closest(".evento");

    if (evento) {
        abrirDetalhes(evento);
    }

});


botaoFechar.addEventListener("click", function () {
    modal.style.display = "none";
});


modal.addEventListener("click", function (evento) {

    if (evento.target === modal) {
        modal.style.display = "none";
    }

});


// ===================================
// CITi CALENDAR — ABRIR FORMULÁRIO
// ===================================

const botaoAbrirFormulario = document.getElementById("abrir-formulario-evento");

const formularioCadastro = document.getElementById("modal-cadastro-evento");

const botaoFecharFormulario = document.getElementById("fechar-formulario-evento");

const formulario = document.getElementById("formulario-evento");


botaoAbrirFormulario.addEventListener("click", function () {
    formularioCadastro.style.display = "flex";
});


botaoFecharFormulario.addEventListener("click", function () {
    formularioCadastro.style.display = "none";
});


formularioCadastro.addEventListener("click", function (evento) {

    if (evento.target === formularioCadastro) {
        formularioCadastro.style.display = "none";
    }

});


// ===================================
// CITi CALENDAR — CRIAR EVENTO
// ===================================

function criarEventoNaTela(evento) {

    const data = new Date(evento.data + "T00:00:00");

    const mes = data.getMonth();
    const ano = data.getFullYear();

    const dia = String(data.getDate()).padStart(2, "0");

    const novoEvento = document.createElement("article");

    novoEvento.className = "evento";

    novoEvento.dataset.categoria = evento.categoria;
    novoEvento.dataset.mes = mes;
    novoEvento.dataset.ano = ano;

    novoEvento.dataset.horario = evento.horario || "A definir";
    novoEvento.dataset.local = evento.local || "A definir";
    novoEvento.dataset.responsavel = evento.responsavel || "A definir";

    novoEvento.dataset.dataExibicao =
        dia + "/" +
        String(mes + 1).padStart(2, "0") + "/" +
        ano;

    const dataEvento = document.createElement("div");
    dataEvento.className = "data-evento";

    const nomeMes = document.createElement("span");
    nomeMes.textContent = nomesMesesCurtos[mes];

    const numeroDia = document.createElement("strong");
    numeroDia.textContent = dia;

    dataEvento.appendChild(nomeMes);
    dataEvento.appendChild(numeroDia);


    const informacoes = document.createElement("div");
    informacoes.className = "informacoes-evento";

    const categoria = document.createElement("span");
    categoria.textContent = categorias[evento.categoria] || evento.categoria;

    const titulo = document.createElement("h4");
    titulo.textContent = evento.titulo;

    const descricao = document.createElement("p");
    descricao.textContent = evento.descricao;

    informacoes.appendChild(categoria);
    informacoes.appendChild(titulo);
    informacoes.appendChild(descricao);


    const seta = document.createElement("span");
    seta.className = "seta-evento";
    seta.textContent = "→";


    novoEvento.appendChild(dataEvento);
    novoEvento.appendChild(informacoes);
    novoEvento.appendChild(seta);

    listaEventos.appendChild(novoEvento);

}


// ===================================
// CITi CALENDAR — CARREGAR EVENTOS SALVOS
// ===================================

eventosSalvos.forEach(function (evento) {
    criarEventoNaTela(evento);
});


// ===================================
// CITi CALENDAR — SALVAR NOVO EVENTO
// ===================================

formulario.addEventListener("submit", function (envio) {

    envio.preventDefault();

    const titulo = document.getElementById("novo-titulo").value.trim();

    const descricao = document.getElementById("nova-descricao").value.trim();

    const data = document.getElementById("nova-data").value;

    const horario = document.getElementById("novo-horario").value;

    const categoria = document.getElementById("nova-categoria").value;

    const local = document.getElementById("novo-local").value.trim();

    const responsavel = document.getElementById("novo-responsavel").value.trim();


    const novoEvento = {
        titulo: titulo,
        descricao: descricao,
        data: data,
        horario: horario,
        categoria: categoria,
        local: local,
        responsavel: responsavel
    };


    // Guardar o evento na lista

    eventosSalvos.push(novoEvento);

    // Guardar a lista no navegador

    localStorage.setItem(
        chaveArmazenamento,
        JSON.stringify(eventosSalvos)
    );


    // Mostrar o evento no calendário

    criarEventoNaTela(novoEvento);


    // Ir automaticamente para o mês do novo evento

    const dataEvento = new Date(data + "T00:00:00");

    mesAtual = dataEvento.getMonth();
    anoAtual = dataEvento.getFullYear();

    filtroEventos.value = "todos";

    atualizarMes();


    // Limpar e fechar o formulário

    formulario.reset();

    formularioCadastro.style.display = "none";

});


// ===================================
// CITi CALENDAR — FECHAR COM ESC
// ===================================

document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {
        modal.style.display = "none";
        formularioCadastro.style.display = "none";
    }

});


// ===================================
// CITi CALENDAR — INICIALIZAÇÃO
// ===================================

atualizarMes();

