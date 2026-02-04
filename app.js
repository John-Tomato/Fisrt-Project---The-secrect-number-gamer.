let listaDeNumerosSorteados = []; 
let numeroMaximo = 10;
let numeroSecreto = numeroAleatorio();
let tentativas = 1;


console.log (numeroSecreto)

function textoNaTela (tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}
function mensagemInicial () {
    textoNaTela ('h1', 'Jogo do numero');
    textoNaTela ('p', `Selecione um numero entre 1 e ${numeroMaximo}`);
}

mensagemInicial ();

function verificarChute() {
    let chute = document.querySelector ('input').value;
    console.log (chute == numeroSecreto);
    if (chute == numeroSecreto){
        textoNaTela('h1', 'Acertou');
        let palavraTentativa = tentativas > 1 ? 'tentativas':'tentativa'
        let mensagemTentativas = `Você descobriu o numero secreto com ${tentativas} ${palavraTentativa}`
        textoNaTela('p', mensagemTentativas);
        document.getElementById ('reiniciar').removeAttribute('disabled')
    } else {
        if (chute < numeroSecreto){
            textoNaTela('p', `O numero secreto é maior que ${chute}` );
        } else {
            textoNaTela('p', `O numero secreto é menor que ${chute}` );
        }
        tentativas++;
        limparCampo()
    }
}

function numeroAleatorio () {
 let numeroEscolhido =  parseInt(Math.random()* numeroMaximo + 1);
 let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
 if (quantidadeDeElementosNaLista == numeroMaximo){
    listaDeNumerosSorteados=[];
 }
 if (listaDeNumerosSorteados.includes(numeroEscolhido)){
    return numeroAleatorio(); 
 } else {
    listaDeNumerosSorteados.push (numeroEscolhido);
    console.log(listaDeNumerosSorteados);
    return numeroEscolhido
 }
}
function limparCampo () {
    chute = document.querySelector('input');
    chute.value = ''

} 
function botaoReiniciar() {
    numeroSecreto = numeroAleatorio (); 
    limparCampo();
    tentativas = 1;
    mensagemInicial ();
    document.getElementById ('reiniciar').setAttribute('disabled', true)
    console.log (numeroSecreto)
}