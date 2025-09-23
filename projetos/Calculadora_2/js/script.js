// ------------------ Funções principais ------------------
function insert(num) {
    const display = document.getElementById('resultado');
    display.innerHTML += num;
    animateButton(num);
}

function clean() {
    document.getElementById('resultado').innerHTML = "";
}

function back() {
    const display = document.getElementById('resultado');
    display.innerHTML = display.innerHTML.slice(0, -1);
}

// ------------------ Função calcular ------------------
let memoria = 0;
let historico = [];

function calcular() {
    const display = document.getElementById('resultado');
    let expr = display.innerHTML;

    if (!expr) {
        display.innerHTML = "Nada para calcular";
        return;
    }

    try {
        expr = expr.replace(/√\(/g, "Math.sqrt(")
                   .replace(/\^/g, "**")
                   .replace(/sin\(/g, "Math.sin(")
                   .replace(/cos\(/g, "Math.cos(")
                   .replace(/tan\(/g, "Math.tan(")
                   .replace(/log\(/g, "Math.log10(")
                   .replace(/%/g, "/100");

        let resultado = eval(expr);

        if (!isFinite(resultado)) {
            display.innerHTML = "😱 Não dá!";
        } else if (resultado > 1e10) {
            display.innerHTML = "🔥 Muito grande!";
        } else {
            display.innerHTML = resultado;
        }

        historico.push(`${expr} = ${resultado}`);
        atualizarHistorico();

    } catch (e) {
        display.innerHTML = "Erro 😵";
    }
}

// ------------------ Função de temas ------------------
function mudarCor(tema) {
    const root = document.documentElement;
    if(tema === 'preto'){
        root.style.setProperty('--cor-calculadora', '#000000');
        root.style.setProperty('--cor-botoes', '#333333');
        root.style.setProperty('--cor-texto-botoes', '#ffffff');
        root.style.setProperty('--cor-resultado', '#222222');
        root.style.setProperty('--cor-texto-resultado', '#ffffff');
        root.style.setProperty('--cor-titulo', '#ffffff');
    } else if(tema === 'branco'){
        root.style.setProperty('--cor-calculadora', '#ffffff');
        root.style.setProperty('--cor-botoes', '#dddddd');
        root.style.setProperty('--cor-texto-botoes', '#000000');
        root.style.setProperty('--cor-resultado', '#eeeeee');
        root.style.setProperty('--cor-texto-resultado', '#000000');
        root.style.setProperty('--cor-titulo', '#000000');
    } else if(tema === 'gradiente'){
        root.style.setProperty('--cor-calculadora', 'linear-gradient(to right, #ff4d6d, #ffb3c6)');
        root.style.setProperty('--cor-botoes', 'rgba(255, 255, 255, 0.8)');
        root.style.setProperty('--cor-texto-botoes', '#000000');
        root.style.setProperty('--cor-resultado', '#ffffff');
        root.style.setProperty('--cor-texto-resultado', '#000000');
        root.style.setProperty('--cor-titulo', '#ffffff');
    }
}

// ------------------ Botões científicos ------------------
function toggleCientificos() {
    const div = document.getElementById('cientificos');
    if(div.style.display === 'none' || div.style.display === '') {
        div.style.display = 'grid';
    } else {
        div.style.display = 'none';
        document.getElementById('moeda-panel').style.display = 'none';
    }
}

// ------------------ Conversão de moeda ------------------
function toggleMoeda() {
    const panel = document.getElementById('moeda-panel');
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

function converterMoeda() {
    const de = document.getElementById('moeda-de').value;
    const para = document.getElementById('moeda-para').value;
    const valor = parseFloat(document.getElementById('valor-moeda').value);

    if(isNaN(valor)) {
        document.getElementById('resultado-moeda').innerText = "Digite um valor válido!";
        return;
    }

    const taxas = {
        "BRL": { "BRL":1, "USD":0.2, "EUR":0.1667 },
        "USD": { "BRL":5, "USD":1, "EUR":0.8333 },
        "EUR": { "BRL":6, "USD":1.2, "EUR":1 }
    };

    const resultado = valor * taxas[de][para];
    document.getElementById('resultado-moeda').innerText = `${valor} ${de} = ${resultado.toFixed(2)} ${para}`;
}

// ------------------ Funções de memória (CORRIGIDAS) ------------------
function Mmais() {
    const display = document.getElementById('resultado');
    const valorAtual = parseFloat(display.innerHTML);
    
    if (!isNaN(valorAtual)) {
        memoria += valorAtual;
        display.innerHTML = "M+ " + valorAtual;
        setTimeout(() => {
            if (display.innerHTML === "M+ " + valorAtual) {
                display.innerHTML = "";
            }
        }, 1000);
    } else {
        display.innerHTML = "Erro M+";
        setTimeout(() => { display.innerHTML = ""; }, 1000);
    }
}

function MR() {
    const display = document.getElementById('resultado');
    display.innerHTML = memoria;
}

function MC() {
    memoria = 0;
    const display = document.getElementById('resultado');
    display.innerHTML = "MC";
    setTimeout(() => { display.innerHTML = ""; }, 1000);
}

// ------------------ Histórico ------------------
function atualizarHistorico() {
    const histDiv = document.getElementById('historico');
    if(!histDiv) return;
    histDiv.innerHTML = historico.map(op => `<p onclick="insertHistorico('${op.split('=')[1]}')">${op}</p>`).join('');
}

function insertHistorico(valor) {
    document.getElementById('resultado').innerHTML = valor;
}

// ------------------ Animação de botão ------------------
function animateButton(num){
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
        if(btn.innerHTML === num){
            btn.style.transform = 'scale(0.9)';
            setTimeout(()=> btn.style.transform = 'scale(1)', 100);
        }
    });
}