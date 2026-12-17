
// Capturar os elementos do formulário
const form = document.getElementById('formNatal');
const inputCep = document.getElementById('cep');
const inputRua = document.getElementById('rua');
const inputBairro = document.getElementById('bairro');
const inputCidade = document.getElementById('cidade');
const inputEstado = document.getElementById('estado');

// Buscar endereço pelo CEP
if (inputCep) {
    inputCep.addEventListener('blur', () => {
        const cepLimpo = inputCep.value.replace(/\D/g, '');

        if (cepLimpo.length !== 8) return;

        fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
            .then(resposta => resposta.json())
            .then(dados => {
                if (dados.erro) {
                    alert('CEP não encontrado!');
                    return;
                }

                inputRua.value = dados.logradouro;
                inputBairro.value = dados.bairro;
                inputCidade.value = dados.localidade;
                inputEstado.value = dados.uf;
            })
            .catch(() => {
                alert('Erro ao buscar o CEP. Tente novamente.');
            });
    });
}

// Enviar cadastro
if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        alert('Dados enviados com sucesso!');
        form.reset();
    });
}

// Abrir vídeo de Natal
function mostrarVideo() {
    window.open(
        'https://www.youtube.com/results?search_query=videos+de+natal',
        '_blank'
    );
}

// Abrir música de Natal
function mostrarAudio() {
    window.open(
        'https://www.youtube.com/results?search_query=musicas+natalinas+instrumentais',
        '_blank'
    );
}
