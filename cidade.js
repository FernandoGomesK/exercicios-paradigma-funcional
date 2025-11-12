
const cidades = [
    { nome: "Campo Grande", populacao: 900000 },
    { nome: "Dourados", populacao: 230000 },
    { nome: "Corumbá", populacao: 120000 },
    { nome: "Três Lagoas", populacao: 170000 }
];


const listaUL = document.querySelector('#listaCidade ul');
const botaoFiltrar = document.getElementById('filtroCidadeBotao');


const botaoMostrarTodas = document.getElementById('mostrarCidadesBotao');


if (!listaUL) {
    console.error("Elemento <ul> dentro de #listaCidade não encontrado.");
}


function exibirCidadesNaLista(cidadesParaExibir) {
    listaUL.innerHTML = ''; 

    cidadesParaExibir.forEach(cidade => {
        const novoLI = document.createElement('li');
        novoLI.textContent = `${cidade.nome} (População: ${cidade.populacao.toLocaleString('pt-BR')})`;
        listaUL.appendChild(novoLI);
    });
}


function filtrarECidades() {
  
    const cidadesFiltradas = cidades.filter(cidade => cidade.populacao > 150000);

    
    console.log("Cidades com mais de 150 mil habitantes:", cidadesFiltradas);

   
    if (listaUL) {
        exibirCidadesNaLista(cidadesFiltradas);
    }
}


if (botaoFiltrar) {
    botaoFiltrar.addEventListener('click', filtrarECidades);
} else {
    console.error("Botão 'filtroCidadeBotao' não encontrado.");
}

if(botaoMostrarTodas) {
    botaoMostrarTodas.addEventListener('click', () => {
        console.log("Mostrando todas as cidades:", cidades);
        exibirCidadesNaLista(cidades); // Chama a função, passando o array COMPLETO
    });
} else {
    console.error("Botão 'mostrarCidades' não encontrado.");
}

