const controle = document.querySelectorAll("[data-controle]")
const estatistica = document.querySelectorAll("[data-estatistica]")
const pecas = {
    "bracos": {
        "forca": 29,
        "poder": 35,
        "energia": -21,
        "velocidade": -5
    },

    "blindagem": {
        "forca": 41,
        "poder": 20,
        "energia": 0,
        "velocidade": -20
    },
    "nucleos":{
        "forca": 0,
        "poder": 7,
        "energia": 48,
        "velocidade": -24
    },
    "pernas":{
        "forca": 27,
        "poder": 21,
        "energia": -32,
        "velocidade": 42
    },
    "foguetes":{
        "forca": 0,
        "poder": 28,
        "energia": 0,
        "velocidade": -2
    }
}

controle.forEach( (elemento) => {
    elemento.addEventListener("click", (evento) => {
        const operacao = evento.target.dataset.controle;
        const alterou = manipulaDados(operacao, evento.target.parentNode);

        if(alterou) {
            atualizaEstatistica(evento.target.dataset.peca, operacao);
        }
    });
});

function manipulaDados(operacao, controle) {
    const peca = controle.querySelector("[data-contador]");

    if(operacao === "-") {
        if(parseInt(peca.value) <= 0) {
            return false;
        }
        peca.value = parseInt(peca.value) - 1;
    } else {
        peca.value = parseInt(peca.value) + 1;
    }

    return true;
 }

 function atualizaEstatistica(peca, operacao) {
    const sinal = operacao === "-" ? -1 : 1;

    estatistica.forEach( (elemento ) => {
        elemento.textContent = parseInt(elemento.textContent) + sinal * pecas[peca][elemento.dataset.estatistica]
    })
}
