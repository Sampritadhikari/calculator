let display = document.getElementById("display");


function appendValue(value) {
display.value += value;
}


function clearDisplay() {
display.value = "";
}


function deleteLast() {
display.value = display.value.slice(0, -1);
}


// Advanced % like real calculator
function calculate() {
try {
let exp = display.value;


if (exp.includes('%')) {
let parts = exp.split(/([+\-*/])/);
let num1 = parseFloat(parts[0]);
let operator = parts[1];
let num2 = parseFloat(parts[2].replace('%', ''));


let percentValue = (num1 * num2) / 100;


if (operator === '+') display.value = num1 + percentValue;
else if (operator === '-') display.value = num1 - percentValue;
else if (operator === '*') display.value = num1 * percentValue;
else if (operator === '/') display.value = num1 / percentValue;
}
else {
display.value = eval(exp);
}


} catch (e) {
display.value = "Error";
}
}