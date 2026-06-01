
const quizData = [
    {
          question: "Qual é a principal molécula utilizada pelas células como 'moeda energética' para realizar trabalho celular?",
        options: ["Glicose", "Adenosina Trifosfato (ATP)", "NADH", "Ácido pirúvico"],
        correct: 1,
        points: 50 // Nível Fácil
    },
    {
        question: "Em qual organela celular ocorre a maior parte do processo de respiração celular aeróbia nos eucariontes?",
        options: ["Complexo de Golgi", "Cloroplasto", "Mitocôndria", "Retículo Endoplasmático"],
        correct: 2,
        points: 50
    },
    {
        question: "Onde ocorre especificamente a etapa da Glicólise dentro da célula?",
        options: ["No citosol (citoplasma)", "Na matriz mitocondrial", "Nas cristas mitocondriais", "No espaço intermembranas"],
        correct: 0,
        points: 60
    },
    {
        question: "Qual é o saldo líquido de moléculas de ATP produzidas diretamente por molécula de glicose ao final da Glicólise?",
        options: ["4 ATPs", "32 ATPs", "2 ATPs", "36 ATPs"],
        correct: 2,
        points: 60
    },
    {
         question: "Durante a glicólise, a molécula de glicose (6 carbonos) é quebrada em duas moléculas de 3 carbonos chamadas de:",
        options: ["Acetil-CoA", "Ácido Cítrico", "NADH", "Piruvato (ou ácido pirúvico)"],
        correct: 3,
        points: 70
    },
    {
        question: "O que estuda fundamentalmente a Bioenergética?",
        options: [
            "A reprodução de vírus e bactérias nas células.",
            "Como as células transformam, armazenam e utilizam energia.",
            "A formação estrutural de ossos e tecidos musculares.",
            "O mapeamento genético do DNA celular."
        ],
        correct: 1,
        points: 80 // Nível Médio
    },
    {
          question: "Antes de entrar no Ciclo de Krebs, o piruvato é descarboxilado e oxidado, ligando-se a uma coenzima. Qual composto é formado?",
        options: ["Oxaloacetato", "Succinato", "Acetil-CoA", "Malato"],
        correct: 2,
        points: 80
    },
    {
        question: "Onde se localiza a energia armazenada na molécula de ATP?",
        options: [
            "Nas ligações químicas entre os seus grupos fosfato.",
            "No núcleo da base nitrogenada adenina.",
            "Dentro do açúcar ribose acoplado.",
            "Nos elétrons livres de sua superfície hidrofilica."
        ],
        correct: 0,
        points: 90
    },
    {
        question: "Qual a função principal dos transportadores NADH e FADH₂ gerados nas etapas iniciais da respiração?",
        options: ["Doar elétrons de alta energia para a cadeia transportadora", "Atuar como enzimas na quebra de glicose", "Bombear prótons diretamente para fora da célula", "Sintetizar ATP por fosforilação ao nível do substrato"],
        correct: 0,
        points: 100
    },
    {
        question: "Durante o Ciclo de Krebs, o grupo acetil liga-se inicialmente a qual molécula de 4 carbonos para formar o citrato?",
        options: ["Alfa-cetoglutarato", "Oxaloacetato", "Fumarato", "Succil-CoA"],
        correct: 1,
        points: 110
    },
    {
         question: "Qual molécula é amplamente conhecida como a 'moeda energética' das células?",
        options: ["DNA", "Glicose", "ATP", "Lipídio"],
        correct: 2,
        points: 120 // Nível Difícil
    },
    {
       question: "Na cadeia transportadora de elétrons, qual é o papel crucial do Oxigênio (O2)?",
        options: [
            "Ele inicia o processo quebrando a glicose.",
            "Atua como aceptor final de elétrons, combinando-se com hidrogênio para formar água.",
            "Transporta o ATP para fora da mitocôndria.",
            "Destrói as toxinas do Ciclo de Krebs."
        ],
        correct: 1,
        points: 130
    },
    {
         question: "Qual é o principal combustível carboidrato utilizado pelas células para iniciar a produção de energia?",
        options: ["Glicose", "Frutose", "Lactose", "Amido"],
        correct: 0,
        points: 150
    },
    {
      question: "Considerando o rendimento energético máximo teórico moderno da oxidação completa de uma glicose, qual etapa gera mais ATPs por fosforilação oxidativa?",
        options: ["Glicólise", "Oxidação do Piruvato", "Ciclo de Krebs", "A passagem de elétrons provenientes de todos os NADH e FADH₂ pela cadeia respiratória"],
        correct: 3,
        points: 160
    },
    {
         question: "Onde estão localizadas as proteínas que compõem a Cadeia Transportadora de Elétrons?",
        options: [
            "Nas cristas da membrana interna da mitocôndria.",
            "Livres no citoplasma celular.",
            "No núcleo celular.",
            "Na membrana plasmática da célula."],
        correct: 0,
        points: 170// Índice B
    }
];

// Variáveis de Estado do Jogo
let currentQuestionIndex = 0;
let score = 0;
let correctAnswersCount = 0;
let wrongAnswersCount = 0;

// Elementos do DOM
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const progressText = document.getElementById("progress");
const scoreDisplay = document.getElementById("score-display");

const finalScoreEl = document.getElementById("final-score");
const totalCorrectEl = document.getElementById("total-correct");
const totalWrongEl = document.getElementById("total-wrong");
const performanceMessage = document.getElementById("performance-message");

// Event Listeners Principais
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", handleNextButton);
restartBtn.addEventListener("click", startQuiz);

// Função para iniciar o jogo
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    correctAnswersCount = 0;
    wrongAnswersCount = 0;
    
    startScreen.classList.add("hidden");
    endScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    
    updateScoreDisplay();
    showQuestion();
}

// Função para carregar a questão atual na tela
function showQuestion() {
    resetState();
    const currentQuestion = quizData[currentQuestionIndex];
    
    // Atualiza cabeçalho e progresso
    progressText.innerText = `Pergunta ${currentQuestionIndex + 1} de ${quizData.length}`;
    questionText.innerText = currentQuestion.question;
    
    // Gera dinamicamente os botões das alternativas
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => selectOption(index));
        optionsContainer.appendChild(button);
    });
}

// Limpa o estado anterior das alternativas e botões de navegação
function resetState() {
    nextBtn.classList.add("hidden");
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

// Função disparada ao clicar em uma alternativa
function selectOption(selectedIndex) {
    const currentQuestion = quizData[currentQuestionIndex];
    const correctIndex = currentQuestion.correct;
    const allButtons = optionsContainer.querySelectorAll(".option-btn");
    
    // Desabilita todos os botões para impedir cliques múltiplos
    allButtons.forEach(btn => btn.disabled = true);
    
    // Validação da resposta com feedback visual direcionado
    if (selectedIndex === correctIndex) {
        allButtons[selectedIndex].classList.add("correct-blink");
        // Sistema de pontuação ponderada (Dificuldade crescente: perguntas finais valem mais)
        const pointsGained = 10 + (currentQuestionIndex * 2); 
        score += pointsGained;
        correctAnswersCount++;
    } else {
        allButtons[selectedIndex].classList.add("wrong-blink");
        allButtons[correctIndex].classList.add("correct-blink"); // mostra a correta
        wrongAnswersCount++;
    }
    
    updateScoreDisplay();
    
    // Atualiza o comportamento do botão de navegação
    if (currentQuestionIndex === quizData.length - 1) {
        nextBtn.innerText = "Finalizar Quiz";
    } else {
        nextBtn.innerText = "Próxima Pergunta";
    }
    nextBtn.classList.remove("hidden");
}

// Atualiza o placar em tempo real
function updateScoreDisplay() {
    scoreDisplay.innerText = `Pontos: ${score}`;
}

// Gerencia a paginação do quiz ou o seu encerramento
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showEndScreen();
    }
}

// Renderiza a tela de resultados finais e gera feedbacks condicionais
function showEndScreen() {
    quizScreen.classList.add("hidden");
    endScreen.classList.remove("hidden");

    
    finalScoreEl.innerText = score;
    totalCorrectEl.innerText = correctAnswersCount;
    totalWrongEl.innerText = wrongAnswersCount;

    
    // Mensagens de feedback personalizadas com base na nota de acertos
    const successRate = (correctAnswersCount / quizData.length) * 100;
    
    if (successRate === 100) {
        performanceMessage.innerText = "Excelente! Desempenho digno de um Ph.D. Você domina completamente as vias energéticas e os acoplamentos termodinâmicos!";
    } else if (successRate >= 80) {
        performanceMessage.innerText = "Muito bom! Ótimo rendimento metabólico. Seus conhecimentos em bioenergética celular estão altamente consolidados.";
    } else if (successRate >= 50) {
        performanceMessage.innerText = "Bom trabalho, mas atenção ao balanço energético. Vale a pena revisar a regulação alostérica e o gradiente quimiosmótico.";
    } else {
        performanceMessage.innerText = "Abaixo do esperado para o nível acadêmico. Sugerimos revisar os conceitos fundamentais de termodinâmica celular e a cadeia respiratória.";
    }
}





