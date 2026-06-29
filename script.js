let current = '0';
let stored = null;
let operator = null;
let waitingForOperand = false;
let expressionStr ='';


const resultEl = document.getElementById('result');
const exprEl = document.getElementById('expression');

function updateDisplay(val) {
    resultEl.classList.add('flash');
    setTimeout(() => resultEl.classList.remove('flash'), 80);
    resultEl.textContent = format(val);
    exprEl.textContent = expressionStr;
}

function format(n) {
    if (typeof n === 'string') return n;
    if (isNaN(n)  || !isFinite(n)) return 'Erreur';
    const s = parseFloat(n.toPrecision(12)).toString();
    if (Math.abs(n) >= 1e12 || (Math.abs(n) < 1e-7 && n !== 0)){
        return parseFloat(n.toPrecision(8)).toExponential();
    }
    return s;
}

function input(digit) {
    if (waitingForOperand) {
        current = digit;
        waitingForOperand = false;
    } else {
        current = current === '0' ? digit : (current.length < 12 ? current + digit : current);
    }
    updateDisplay(current);
}

function inputDot() {
    if (waitingForOperand) { 
        current ='0.';
        waitingForOperand = false;
    } else if (!current.includes('.')){
        current +='.';
    }
    updateDisplay(current);
}

function setOp(op){
    const val = parseFloat(current);

    if (stored !== null && !waitingForOperand){
        const res =compute(stored, val,operator); 
            stored= res;
            current= String(res);
    } else {
        stored = val;
}

operator = op;
waitingForOperand = true;
expressionStr = format(stored) + '' + op;
updateDisplay(current);

}

function compute(a, b, op){
    switch(op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return  b !== 0 ? a/b : NaN;
    }
}

function calculate(){
    if (operator === null || stored === null) return;
    const val = parseFloat(current);
    expressionStr = format(stored) + ' ' + operator + ' ' + format(val) + '=';
    const res = compute(stored, val, operator);
    current = String(res);
    stored = null;
    operator = null;
    waitingForOperand = true;
    updateDisplay(res);
}

function clearAll() {
    current = '0';
    stored = null;
    operator = null;
    waitingForOperand = false;
    expressionStr = '';
    updateDisplay('0');
}

function togglesing() {
    current = String(parseFloat(current) * -1);
    updateDisplay(current);
}

function percent() {
    current = String(parseFloat(current) / 100);
    updateDisplay(current);
}

document.addEventListener('keydown', e => {
    if (e.key >=  '0' && e.key <= '9') input(e.key);
    else if (e.key === '.') inputDot();
    else if (e.key === '+') setOp('+');
    else if (e.key === '-') setOp('-');
    else if (e.key === '*') setOp('*');
    else if (e.key === '/') { e.preventDefault(); setOp('/'); }
    else if (e.key === 'Enter' || e.key === '=') calculate();
    else if (e.key === 'Escarpe') clearAll();
    else if (e.key === '%') percent();
    else if (e.key === 'Backspace') {
        if (!waitingForOperand && current.length > 1) current = current.slice(0, -1);
        else current = '0';
        updateDisplay(current);
    }
});
