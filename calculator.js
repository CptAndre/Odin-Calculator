let firstValue = null;
let operator = null;
let operatorPressed = false;

function addNumber(value) {
    display.value += value;
}

function cle() {
    display.value = '';
    firstValue = null;
    operator = null;
    operatorPressed = false;
}

function del() {
    display.value = display.value.slice(0, -1);
}

function handleOperator(op) {
    if (!operatorPressed) {
        firstValue = parseFloat(display.value);
        operator = op;
        display.value += ' ' + op + ' ';
        operatorPressed = true;
    }
}

function calculate() {
    const parts = display.value.split(' ');
    const secondValue = parseFloat(parts[parts.length - 1]);
    
    if (firstValue === null || operator === null) return;
    
    const result = operate(firstValue, secondValue, operator);
    display.value = result;
    
    firstValue = null;
    operator = null;
    operatorPressed = false;
}

function operate(value1,value2,operator){
    if(operator === "+"){
        return add(value1,value2);
    }
    if(operator === "-"){
        return subtract(value1,value2);
    }
    if(operator === "*"){
        return multiply(value1,value2);
    }
    if(operator === "/"){
        return divide(value1,value2);
    }
}

function add (num1,num2){
    return num1+num2;
}

function subtract(num1,num2){
    return num1-num2;
}

function multiply(num1,num2){
    return num1*num2;
}

function divide(num1,num2){
    if (num2 === 0){
        return "indefinite";
    }
    return num1/num2;
}

document.addEventListener('keydown', event => {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        addNumber(key);
    }

    else if (key === '.') {
        addNumber('.');
    }

    else if (key === '+' || key === '-') {
        event.preventDefault();
        handleOperator(key);
    }

    else if (key === '*') {
        event.preventDefault();
        handleOperator('*');
    }

    else if (key === '/' || key === ':') {
        event.preventDefault();
        handleOperator('/');
    }

    else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    }

    else if (key === 'Backspace') {
        event.preventDefault();
        del();
    }

    else if (key === 'Escape' || key.toLowerCase() === 'c') {
        event.preventDefault();
        cle();
    }
});