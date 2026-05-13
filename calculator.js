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

console.log(operate(5,2,"*"));
console.log(operate(4,0,"/"));
console.log(operate(5,-6,"+"));