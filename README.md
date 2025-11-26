# 🚀 Hackathon Alura ONE | Dashboard de Participantes

Este projeto é o **frontend** de um sistema de gerenciamento de participantes construído para a Hackathon Alura ONE. Ele consome uma API RESTful de backend (geralmente em Spring Boot) para realizar o cadastro, visualização, contagem e exclusão de participantes.

## ✨ Funcionalidades Principais

* **Cadastro (CRUD: Create):** Formulário simples para inscrição de novos participantes.
* **Contadores Dinâmicos (Read):** Exibe em tempo real o total de inscritos, certificados e a divisão por categoria (Backend, Frontend, Data Science).
* **Visualização em Cards (Read):** Lista todos os participantes cadastrados em cards personalizados, mantendo o estilo visual.
* **Exclusão (CRUD: Delete):** Permite remover participantes da base de dados através de um botão nos cards.
* **Tecnologia:** HTML, CSS customizado e JavaScript puro (Vanilla JS) para a lógica e comunicação com a API, utilizando Bootstrap 5 para o layout.

## 🛠️ Configuração e Execução

Este é um projeto frontend estático (HTML/CSS/JS) que depende de um **servidor backend** para o armazenamento dos dados.

### Pré-requisitos

1.  Um navegador web moderno (Chrome, Firefox, Edge, etc.).
2.  O **servidor backend** (API REST) deve estar em execução na porta `8080`.

### Passos para Rodar

1.  **Clone ou Baixe** este repositório.
2.  **Execute o Backend:** Certifique-se de que sua API REST (servidor Spring Boot) está rodando no endereço `http://localhost:8080/participantes`.
3.  **Abra o Frontend:** Simplesmente abra o arquivo `index.html` em seu navegador.
    * *Dica:* Para evitar problemas de CORS ou carregamento, é recomendável usar uma extensão de servidor local simples (como o Live Server no VS Code) ou um servidor HTTP básico.

### Estrutura do Projeto

## 🔗 Configuração da API

A variável `BASE_URL` no arquivo `script.js` define o endereço da API. Se você mudar a porta do backend, atualize-a:

javascript
// script.js
const BASE_URL = 'http://localhost:8080/participantes';

![oracler1](https://github.com/user-attachments/assets/87b91874-450d-4a3c-81a3-12f827b309e3)


![oracler2](https://github.com/user-attachments/assets/95216fb7-85f1-486a-a02c-ad1ea9edd14d)
