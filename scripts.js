// ==========================================================================
// PARADIGMA ORIENTADO A OBJETOS (Classe Parquímetro)
// ==========================================================================
class Parquimetro {
    constructor() {
        this.tempoPermanencia = 0;
        this.troco = 0;
        this.mensagemErro = "";
    }

    // Processa o valor e calcula o tempo e o troco baseado nas regras do negócio
    calcularEstacionamento(valor) {
        this.tempoPermanencia = 0;
        this.troco = 0;
        this.mensagemErro = "";

        // Regra de validação: Menor que R$ 1,00 é insuficiente
        if (valor < 1.00) {
            this.mensagemErro = "Valor insuficiente. O valor mínimo aceito é R$ 1,00.";
            return false;
        }

        // Aplicação das faixas de preço da tabela informativa
        if (valor >= 1.00 && valor < 1.75) {
            this.tempoPermanencia = 30;
            this.troco = valor - 1.00;
        } 
        else if (valor >= 1.75 && valor < 3.00) {
            this.tempoPermanencia = 60;
            this.troco = valor - 1.75;
        } 
        else { // Valores maiores ou iguais a R$ 3,00 batem no limite máximo de tempo
            this.tempoPermanencia = 120;
            this.troco = valor - 3.00;
        }

        return true;
    }
}

// ==========================================================================
// GERENCIAMENTO DA INTERFACE (DOM)
// ==========================================================================

// Instanciação única do Objeto
const operacaoParquimetro = new Parquimetro();

// Captura de elementos
const inputValor = document.getElementById("valor-inserido");
const btnInserir = document.getElementById("btn-inserir");
const containerTicket = document.getElementById("ticket-saida");
const containerAlerta = document.getElementById("mensagem-alerta");

const displayTempo = document.getElementById("ticket-tempo");
const displayTroco = document.getElementById("ticket-troco");
const linhaTroco = document.getElementById("linha-troco");

// Função executora acionada pelo clique do botão
function executarTransacao() {
    const valorDigitado = parseFloat(inputValor.value);

    // Validação básica do campo input
    if (isNaN(valorDigitado) || valorDigitado <= 0) {
        containerAlerta.innerText = "Por favor, insira um valor numérico válido.";
        containerAlerta.classList.remove("oculto");
        containerTicket.classList.add("oculto");
        return;
    }

    // Aciona a lógica interna do objeto construído por POO
    const resultadoSucesso = operacaoParquimetro.calcularEstacionamento(valorDigitado);

    if (!resultadoSucesso) {
        // Fluxo de erro: Exibe mensagem de valor insuficiente
        containerAlerta.innerText = operacaoParquimetro.mensagemErro;
        containerAlerta.classList.remove("oculto");
        containerTicket.classList.add("oculto");
    } else {
        // Fluxo de sucesso: Esconde avisos e monta o Ticket na tela
        containerAlerta.classList.add("oculto");
        containerTicket.classList.remove("oculto");

        displayTempo.innerText = `${operacaoParquimetro.tempoPermanencia} minutos`;
        
        // Exibe o troco formatado em moeda brasileira local (R$)
        displayTroco.innerText = `R$ ${operacaoParquimetro.troco.toFixed(2).replace('.', ',')}`;
    }
}

// Função auxiliar para injetar valor clicado nos cards diretamente no formulário
function preencherValor(valorAlvo) {
    inputValor.value = valorAlvo.toFixed(2);
    containerAlerta.classList.add("oculto");
}

// Escuta ativa de eventos
btnInserir.addEventListener("click", executarTransacao);