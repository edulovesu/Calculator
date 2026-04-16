function add(a,b){
    return a+b;
}
function subtract(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
function divide(a,b){
    return a/b;
}

let firstNum = '';
let secondNum = '';
let operator = '';
let onSecondNum = false;

function operate(operator, a, b){
   a = Number(a)
   b = Number(b)

   switch(operator) {
    case '+' : return add(a,b)
    case '-' : return subtract(a,b)
    case '*' : return multiply(a,b)
    case '/' : return b=== 0 ? 'Error' : divide(a,b)
    default: return null
   }
}
const display = document.querySelector("#display");
const numbers = document.querySelectorAll(".number");
numbers.forEach(number => number.addEventListener('click',function(){
    const clickedNumber = number.textContent;
    if (!onSecondNum) {
        firstNum += clickedNumber;
        display.value = firstNum;
    }
    else{
        secondNum += clickedNumber;
        display.value = secondNum;
    }
}))

const operators = document.querySelectorAll(".operator");
operators.forEach(btn => btn.addEventListener('click', function(){
    if (firstNum !== '') {
        operator = btn.textContent;
        onSecondNum = true;
    }
}))

const equalsButton = document.querySelector("#equals");
equalsButton.addEventListener('click', function(){
    if (firstNum && operator && secondNum) {
        const result = operate(operator, firstNum, secondNum);
        display.value = result;
        firstNum = result.toString();
        secondNum = '';
        operator = '';
        onSecondNum = false;
    }
});

const clearButton = document.querySelector("#clear");
clearButton.addEventListener('click', function(){
    firstNum = '';
    secondNum = '';
    display.value = '0';
});


// const display = document.querySelector("#display"); 
// const numbers = document.querySelectorAll(".number");
// numbers.forEach(button => button.addEventListener('click', function(){
//     const clickedNumber = button.textContent;
//     if (!onSecondNum) {
//         firstNum += clickedNumber;
//         display.textContent = firstNum;
//     } else {
//         secondNum += clickedNumber;
//         display.textContent = secondNum;
//     }
// }))

// const operators = document.querySelectorAll(".operator");
// operators.forEach(button => button.addEventListener('click', function(){
//     if (firstNum !== '') {
//         operator = button.textContent;
//         onSecondNum = true;
//     }
// }))

// const equalsButton = document.querySelector("#equals");
// equalsButton.addEventListener('click', function(){
//     if(firstNum && operator && secondNum){
//         const result = operate(operator, firstNum, secondNum);
//         display.textContent = result;
//         firstNum = result.toString();
//         secondNum = '';
//         operator = '';
//         onSecondNum = false;
//     }
// })
