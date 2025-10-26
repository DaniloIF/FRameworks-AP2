/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
/* * Arquivo: controller.js
 * Lógica JavaScript para consumo da API ViaCEP
 */

document.addEventListener('DOMContentLoaded', () => {
    const inputCep = document.getElementById('cep');

    // Função para limpar os campos de endereço
    const limparCampos = () => {
        document.getElementById('logradouro').value = "";
        document.getElementById('bairro').value = "";
        document.getElementById('localidade').value = "";
        document.getElementById('uf').value = "";
    };
    
    // Função para preencher os campos com os dados da API
    const preencherCampos = (dados) => {
        document.getElementById('logradouro').value = dados.logradouro;
        document.getElementById('bairro').value = dados.bairro;
        document.getElementById('localidade').value = dados.localidade;
        document.getElementById('uf').value = dados.uf;
        
        // Foca no campo número após o preenchimento
        document.getElementById('numero').focus();
    };

    // Função principal para buscar o CEP
    const buscarCep = async () => {
        const cep = inputCep.value.replace(/\D/g, ''); // Remove caracteres não numéricos

        // 1. Verifica se o CEP tem 8 dígitos
        if (cep.length !== 8) {
            limparCampos();
            return; 
        }

        const url = `https://viacep.com.br/ws/${cep}/json/`;

        try {
            // 2. Requisição assíncrona usando fetch
            const response = await fetch(url);
            
            // Verifica se a requisição foi bem-sucedida (status 200)
            if (!response.ok) {
                throw new Error(`Erro de rede: ${response.status}`);
            }

            const dados = await response.json();

            // 3. Verifica se o CEP é válido
            if (dados.erro) {
                alert('CEP não encontrado ou inválido.');
                limparCampos();
            } else {
                preencherCampos(dados);
            }
            
        } catch (error) {
            console.error('Erro ao buscar o CEP:', error);
            alert('Falha na comunicação com a API de endereço.');
            limparCampos();
        }
    };

    // 4. Adiciona o evento para chamar a função de busca quando o usuário sair do campo CEP
    inputCep.addEventListener('blur', buscarCep);
    
    // Opcional: Adiciona máscara de CEP (ex: 12345-678)
    inputCep.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 5) {
            value = value.substring(0, 5) + '-' + value.substring(5, 8);
        }
        e.target.value = value;
    });
    
    // Opcional: Impede o envio do formulário padrão para não recarregar a página
    document.getElementById('form-endereco').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Formulário pronto para ser enviado! Dados salvos (simulação).');
    });
});

