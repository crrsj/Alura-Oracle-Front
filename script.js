// URL base da sua API Spring Boot
const BASE_URL = 'http://localhost:8080/participantes'; 
const participantesContainer = document.getElementById('participantes-container');

// ----------------------------------------------------
// INICIALIZAÇÃO E EVENTOS
// ----------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('participante-form');
    const btnRecarregar = document.getElementById('btn-recarregar-lista');

    // Carrega os contadores E a lista de cards ao iniciar
    executarListagemCompleta(); 

    // Evento de Submissão do Formulário (CADASTRO)
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); 
            cadastrarParticipante(form);
        });
    }

    // Evento do Botão "Recarregar Lista"
    if (btnRecarregar) {
        btnRecarregar.addEventListener('click', executarListagemCompleta);
    }
});

/**
 * Função unificada para listar, atualizar contadores e exibir cards.
 */
async function executarListagemCompleta() {
    const participantes = await listarParticipantes();
    
    // Se a listagem foi bem sucedida, exibe os cards
    if (participantes && participantes.length > 0) {
        exibirCardsParticipantes(participantes);
    } else if (participantes) { // Lista vazia (mas sem erro de rede)
         participantesContainer.innerHTML = `
            <div class="col-12 text-center text-muted py-5">
                Nenhum participante cadastrado ainda.
            </div>
         `;
    }
}

// ----------------------------------------------------
// 1. FUNÇÕES DE CRIAÇÃO (POST)
// ----------------------------------------------------

async function cadastrarParticipante(formElement) {
    const formData = new FormData(formElement);
    const data = {};
    
    // Mapeia os dados do formulário
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    try {
        const response = await fetch(BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data) 
        });

        if (response.ok) {
            alert(`🎉 Participante cadastrado com sucesso!`);
            formElement.reset();
            
            // Atualiza contadores e a lista de cards
            executarListagemCompleta(); 
            
        } else if (response.status === 400) {
            const erroData = await response.json();
            alert(`❌ Erro de Validação: ${erroData.message || 'Verifique os dados enviados.'}`);
        } else {
            alert(`❌ Erro ao cadastrar. Status: ${response.status}`);
        }
        
    } catch (error) {
        console.error('Erro de rede ou na requisição:', error);
        alert('Falha na comunicação com o servidor. Verifique se o backend está rodando.');
    }
}

// ----------------------------------------------------
// 2. FUNÇÕES DE LEITURA (GET) E CONTADORES
// ----------------------------------------------------

/**
 * Busca a lista completa de participantes (GET /participantes).
 */
async function listarParticipantes() {
    try {
        const response = await fetch(BASE_URL);
        
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        const participantes = data.content || []; 
        
        // Processa e atualiza os contadores
        atualizarContadores(participantes);
        
        return participantes; 

    } catch (error) {
        console.error('Falha ao buscar participantes:', error);
        document.getElementById('total-inscritos-count').textContent = 'Erro';
        return null; // Retorna null em caso de erro de fetch
    }
}

/**
 * Processa a lista de participantes e calcula os contadores necessários.
 */
function atualizarContadores(participantes) {
    if (!participantes || participantes.length === 0) {
        // Zera todos os contadores
        ['total-inscritos-count', 'certificados-emitidos-count', 'count-backend', 'count-frontend', 'count-datascience'].forEach(id => {
            const element = document.getElementById(id);
            if(element) element.textContent = '0';
        });
        return;
    }

    let certificados = 0;
    let categorias = { BACKEND: 0, FRONTEND: 0, DATA_SCIENCE: 0 };

    participantes.forEach(p => {
        // Contagem de Certificados
        if (p.certificacao === 'SIM') {
            certificados++;
        }
        
        // Contagem por Categoria
        if (p.categoria in categorias) {
            categorias[p.categoria]++; 
        }
    });

    // Atualiza a UI
    document.getElementById('total-inscritos-count').textContent = participantes.length;
    document.getElementById('certificados-emitidos-count').textContent = certificados;
    document.getElementById('count-backend').textContent = categorias.BACKEND;
    document.getElementById('count-frontend').textContent = categorias.FRONTEND;
    document.getElementById('count-datascience').textContent = categorias.DATA_SCIENCE;
}

/**
 * Cria e exibe um card para cada participante na interface.
 */
function exibirCardsParticipantes(participantes) {
    // 1. Limpa o contêiner antes de inserir novos cards
    participantesContainer.innerHTML = '';

    participantes.forEach(p => {
        // Define as cores e classes do badge de Categoria
        const categoriaClasse = p.categoria === 'BACKEND' ? 'alura-badge-blue' : 
                                p.categoria === 'FRONTEND' ? 'alura-badge-orange' : 
                                'alura-badge-green';
        
        // Define cores e textos para a certificação
        const certificacaoTexto = p.certificacao === 'SIM' ? 'Certificado' : 'Sem Certificação';
        const certificacaoCor = p.certificacao === 'SIM' ? 'text-success' : 'text-danger';

        // 2. Cria a estrutura do card em HTML
        const cardHTML = `
            <div class="col-md-6 col-lg-4">
                <div class="card shadow-sm h-100 p-3 alura-form-bg">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <h5 class="card-title fw-bold text-dark-gray">${p.nome}</h5>
                            <span class="badge rounded-pill bg-secondary ${categoriaClasse}">${p.categoria}</span>
                        </div>
                        <p class="card-text text-muted mb-1">
                            <small>Inscrito em: ${p.dataInscricao}</small>
                        </p>
                        <p class="card-text mb-1">
                            <i class="bi bi-envelope"></i> E-mail: ${p.emai}
                        </p>
                        <p class="card-text mb-3">
                            <i class="bi bi-phone"></i> Telefone: ${p.telefone}
                        </p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="fw-bold ${certificacaoCor}">
                                ${certificacaoTexto}
                            </span>
                            <button class="btn btn-sm btn-outline-danger btn-excluir-participante" data-id="${p.id}">
                                Excluir
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // 3. Insere o card no contêiner
        participantesContainer.insertAdjacentHTML('beforeend', cardHTML);
    });
    
    // 4. Adiciona o evento de exclusão a todos os novos botões
    document.querySelectorAll('.btn-excluir-participante').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            excluirParticipante(id);
        });
    });
}


// ----------------------------------------------------
// 3. FUNÇÃO DE EXCLUSÃO (DELETE)
// ----------------------------------------------------

async function excluirParticipante(id) {
    if (!confirm(`Tem certeza que deseja excluir o participante ID: ${id}?`)) {
        return;
    }
    
    try {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.status === 204) { // Código 204 No Content (sucesso)
            alert(`✅ Participante ID ${id} excluído com sucesso!`);
            
            // Atualiza contadores e a lista de cards
            executarListagemCompleta(); 
            
        } else if (response.status === 404) {
            alert(`❌ Erro: Participante ID ${id} não encontrado!`);
        } else {
            alert(`❌ Erro ao excluir. Status: ${response.status}`);
        }
        
    } catch (error) {
        console.error('Erro de rede ou na requisição:', error);
        alert('Falha na comunicação com o servidor.');
    }
}