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
let a = 0
let b = 0
let operator = ['+','-','*','/']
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

function updatea(a) {
    const numbers = document.querySelectorAll('.number')
    numbers.forEach(number => number.addEventListener('click', function(){
        switch(a){
            case 1 : a = 1
            case 2 : a = 2
            case 3 : a = 3
            case 4 : a = 4
            case 5 : a = 5
            case 6 : a = 6
            case 7 : a = 7
            case 8 : a = 8
            case 9 : a = 9
            case 0 : a = 0
        }
    }))
}

function updateb(b){
    const secondnumber = document.querySelectorAll('.number')
    secondnumber.forEach(number => number.addEventListener('click', function(){
        switch(b){
             case 1 : a = 1
            case 2 : a = 2
            case 3 : a = 3
            case 4 : a = 4
            case 5 : a = 5
            case 6 : a = 6
            case 7 : a = 7
            case 8 : a = 8
            case 9 : a = 9
            case 0 : a = 0
        }
    }))
}

const buttons = document.querySelectorAll(".button");
buttons.forEach(button => button.addEventListener("click", function(){
    const value = button.textContent;
    display.value = value;
    display.textContent += value;
}));


const display = document.querySelector(".display"); 