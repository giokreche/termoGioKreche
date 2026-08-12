const palavras = [
    "AFETO",
    "AMADA",
    "SONHO",
    "BEIJO",
    "UNIAO",
    "CASAL",
    "MIMOS",
    "DENGO"
];

const palavraSecreta =
    palavras[Math.floor(Math.random() * palavras.length)];

const tabuleiro = document.getElementById("tabuleiro");
const teclado = document.getElementById("teclado");

let tentativa = 0;
let letraAtual = 0;

const grade = [];

// Criar tabuleiro
for(let i = 0; i < 8; i++){

    const linha = document.createElement("div");
    linha.classList.add("linha");

    const linhaArray = [];

    for(let j = 0; j < 7; j++){

        const celula = document.createElement("div");
        celula.classList.add("letra");

        linha.appendChild(celula);
        linhaArray.push(celula);
    }

    tabuleiro.appendChild(linha);
    grade.push(linhaArray);
}

// Criar teclado
const letras =
"QWERTYUIOPASDFGHJKLZXCVBNM";

for(const letra of letras){

    const botao = document.createElement("button");
    botao.textContent = letra;
    botao.classList.add("tecla");

    botao.addEventListener("click", () => digitar(letra));

    teclado.appendChild(botao);
}

const enter = document.createElement("button");
enter.textContent = "⏎";
enter.classList.add("tecla");

enter.onclick = verificarPalavra;

teclado.appendChild(enter);

const apagar = document.createElement("button");
apagar.textContent = "⌫";
apagar.classList.add("tecla");

apagar.onclick = apagarLetra;

teclado.appendChild(apagar);

function digitar(letra){

    if(letraAtual < 5){

        grade[tentativa][letraAtual].textContent = letra;
        letraAtual++;
    }
}

function apagarLetra(){

    if(letraAtual > 0){

        letraAtual--;

        grade[tentativa][letraAtual].textContent = "";
    }
}

function verificarPalavra(){

    if(letraAtual < 5){
        alert("Digite uma palavra com 5 letras!");
        return;
    }

    let palavra = "";

    for(let i = 0; i < 5; i++){
        palavra += grade[tentativa][i].textContent;
    }

    const letrasRestantes = palavraSecreta.split("");

    // Primeira passada: verdes
    for(let i = 0; i < 5; i++){

        const celula = grade[tentativa][i];

        if(palavra[i] === palavraSecreta[i]){

            celula.classList.add("correta");
            letrasRestantes[i] = null;
        }
    }

    // Segunda passada: amarelos e cinzas
    for(let i = 0; i < 5; i++){

        const celula = grade[tentativa][i];

        if(celula.classList.contains("correta")){
            continue;
        }

        const indice = letrasRestantes.indexOf(palavra[i]);

        if(indice !== -1){

            celula.classList.add("presente");
            letrasRestantes[indice] = null;

        }else{

            celula.classList.add("errada");
        }

        celula.classList.add("flip");
    }

    if(palavra === palavraSecreta){

        setTimeout(() => {
            alert("Parabéns! Você acertou!");
        }, 500);

        return;
    }

    tentativa++;
    letraAtual = 0;

    if(tentativa === 6){

        setTimeout(() => {
            alert("Fim de jogo! A palavra era " + palavraSecreta);
        }, 500);
    }
}
