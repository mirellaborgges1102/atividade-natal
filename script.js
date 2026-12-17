
// Elementos do formulário
const form = document.getElementById('formNatal');
const inputCep = document.getElementById('cep');
const inputRua = document.getElementById('rua');
const inputBairro = document.getElementById('bairro');
const inputCidade = document.getElementById('cidade');
const inputEstado = document.getElementById('estado');

// Consulta o CEP na API ViaCEP
if (inputCep) {
    inputCep.addEventListener('blur', async () => {

        const cepLimpo = inputCep.value.replace(/\D/g, '');

        if (cepLimpo.length !== 8) {
            if (inputCep.value.trim() !== '') {
                alert('Digite um CEP válido com 8 números.');
            }
            return;
        }

        try {
            const resposta = await fetch(
                `https://viacep.com.br/ws/${cepLimpo}/json/`
            );

            if (!resposta.ok) {
                throw new Error('Erro na consulta');
            }

            const dados = await resposta.json();

            if (dados.erro) {
                alert('CEP não encontrado!');
                return;
            }

            inputRua.value = dados.logradouro || '';
            inputBairro.value = dados.bairro || '';
            inputCidade.value = dados.localidade || '';
            inputEstado.value = dados.uf || '';

        } catch (erro) {
            alert('Não foi possível consultar o CEP.');
        }
    });
}

// Envio do formulário
if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        alert('Dados enviados com sucesso!');

        form.reset();
    });
}

// Funções da página inicial
function mostrarVideo() {
    window.open(
        'https://www.youtube.com/results?search_query=videos+de+natal',
        '_blank'
    );
}

function mostrarAudio() {
    window.open(
        'https://www.youtube.com/results?search_query=musicas+natalinas+instrumentais',
        '_blank'
    );
}
