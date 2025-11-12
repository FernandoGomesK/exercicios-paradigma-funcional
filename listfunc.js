
let clientes = [];
let filtroativo = false; 


const form = document.getElementById('CadastroCliente');
const lista = document.getElementById('clientesLista'); 
const filtrobotao = document.getElementById('filtroBotao'); 


const nomeInput = document.getElementById('nome');
const idadeInput = document.getElementById('idade');


function renderizarClientes(listaParaMostrar) {
    let titulo = filtroativo ? 
        'Clientes Maiores de 18 (' : 
        'Clientes Cadastrados (';
    
    lista.innerHTML = `<h2>${titulo}${listaParaMostrar.length}):</h2>`;

    if (listaParaMostrar.length === 0) {
        lista.innerHTML += '<p style="color: gray;">Nenhum cliente para exibir.</p>';
        return;
    }
    

    const container = document.createElement('div');
    container.style.marginTop = '10px';

 
    listaParaMostrar.forEach(cliente => {
        const isMaior = cliente.idade >= 18;
        const statusClass = isMaior ? 'maior-idade' : 'menor-idade';
        const statusTexto = isMaior ? ' (Maior de Idade)' : ' (Menor de Idade)';
        const cor = isMaior ? 'green' : 'orange';

        const item = document.createElement('p');
        item.className = 'cliente-item';
        item.style.padding = '5px 0';
        item.style.borderBottom = '1px dotted #ddd';
        
        item.innerHTML = `
            Nome: <strong style="color: ${cor}">${cliente.nome}</strong>, 
            Idade: ${cliente.idade}
            <span class="${statusClass}">${statusTexto}</span>
        `;
        
        container.appendChild(item); 
    });
    
    lista.appendChild(container); 
}


function cadastrarCliente(e) {
    e.preventDefault(); 
    const nome = nomeInput.value;
    const idade = parseInt(idadeInput.value);

   
    if (nome.trim() === "" || isNaN(idade) || idade < 1) {
        alert("Por favor, preencha o nome e a idade corretamente.");
        return;
    }

    const novoCliente = { nome, idade };

    
    clientes.push(novoCliente);

   
    form.reset();

    
    if (filtroativo) { 
        filtrarMaiores(); 
    } else {
        renderizarClientes(clientes); 
    }
}


function filtrarMaiores() {
    filtroativo = !filtroativo;

    if (filtroativo) { 
        const listaFiltrada = clientes.filter(cliente => cliente.idade >= 18);
        
      
        filtrobotao.textContent = 'Mostrar Todos os Clientes';
        filtrobotao.style.backgroundColor = 'blue';
        filtrobotao.style.color = 'white';
        
        
        renderizarClientes(listaFiltrada);
    } else {
        
        filtrobotao.textContent = 'filtrar cliente maiores de 18';
        filtrobotao.style.backgroundColor = ''; 
        filtrobotao.style.color = 'black';

        
        renderizarClientes(clientes);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    
    filtrobotao.style.padding = '8px 15px';
    filtrobotao.style.cursor = 'pointer';
    filtrobotao.style.border = 'none';
    filtrobotao.style.borderRadius = '5px';
    filtrobotao.style.backgroundColor = 'initial'; 

   
    form.addEventListener('submit', cadastrarCliente);

    
    filtrobotao.addEventListener('click', filtrarMaiores);

    
    renderizarClientes(clientes);
});

document.addEventListener('DOMContentLoaded', () => {
   
    form.addEventListener('submit', cadastrarCliente);

    
    filtrobotao.addEventListener('click', filtrarMaiores);

   
    renderizarClientes(clientes);
});