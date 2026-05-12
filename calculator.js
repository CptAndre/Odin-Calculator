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

console.log(add(1,2),subtract(3,4),multiply(2,2),divide(2,0),divide(6,3));