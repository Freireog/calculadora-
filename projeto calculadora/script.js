// 1. MAPEAMENTO DE ELEMENTOS (Captura de elementos da tela do HTML)
const expressionDisplay = document.getElementById('expression');
const resultDisplay = document.getElementById('result');
const themeToggleBtn = document.getElementById('themeToggle');
const historyList = document.getElementById('historyList');

// Variável interna para guardar a sequência de caracteres digitada
let currentExpression = "";

// 2. FUNÇÃO INSERIR CARACTERES (Chamada pelo onclick="insert(...)")
function insert(value) {
    currentExpression += value;

    // Traduz termos internos de código para exibição visual humana bonita
    let visualExpression = currentExpression
        .replace(/Math.PI/g, 'π')
        .replace(/Math.E/g, 'e')
        .replace(/Math.sqrt\(/g, '√(')
        .replace(/Math.pow\(/g, 'pow(')
        .replace(/\*/g, '×')
        .replace(/\//g, '÷');

    expressionDisplay.innerText = visualExpression;
}

// 3. FUNÇÃO LIMPAR TUDO (Chamada pelo botão AC)
function clearAll() {
    currentExpression = "";
    expressionDisplay.innerText = "";
    resultDisplay.innerText = "0";
}

// 4. FUNÇÃO APAGAR ÚLTIMO CARACTERE (Botão de Backspace ⌫)
function backspace() {
    currentExpression = currentExpression.slice(0, -1);
    expressionDisplay.innerText = currentExpression || "";
}

// 5. FUNÇÃO CALCULAR RESULTADO FINAL (O Coração Matemático)
function calculate() {
    try {
        // Alerta de segurança pedagógico: eval executa strings como código.
        // O método 'eval' lê o texto e resolve as operações matemáticas puras.
        let result = eval(currentExpression);

        if (result !== undefined) {
            resultDisplay.innerText = result;

            // Adiciona a operação bem-sucedida ao painel de histórico lateral
            const li = document.createElement('li');
            li.innerText = `${expressionDisplay.innerText} = ${result}`;
            historyList.appendChild(li);

            // Permite continuar a conta a partir do resultado atual obtido
            currentExpression = result.toString();
        }
    } catch (error) {
        // Caso o usuário monte uma equação impossível de ler
        resultDisplay.innerText = "Erro";
        currentExpression = "";
    }
}

// 6. CONTROLADOR DE TEMA ESCURO / CLARO (Troca de variáveis CSS)
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light');

    // Troca o emoji do botão dependendo do modo ativo no momento
    if (document.body.classList.contains('light')) {
        themeToggleBtn.innerText = "🌙";
    } else {
        themeToggleBtn.innerText = "☀️";
    }
});