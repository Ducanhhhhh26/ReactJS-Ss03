// Calculator logic for b9.html
function toNumber(val) {
    if (typeof val !== 'string' || val.trim() === '' || isNaN(Number(val))) return null;
    return Number(val);
}

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }
function power(base, exponent) { return Math.pow(base, exponent); }
function sqrt(base, root) { return Math.pow(base, 1 / root); }
function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) return 'Chỉ nhận số nguyên không âm';
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}

function calculate(op) {
    var input1 = document.getElementById('input1').value;
    var input2 = document.getElementById('input2').value;
    var num1 = toNumber(input1);
    var num2 = toNumber(input2);
    var result = '';
    switch (op) {
        case 'add':
            if (num1 === null || num2 === null) result = 'Dữ liệu không hợp lệ';
            else result = add(num1, num2);
            break;
        case 'subtract':
            if (num1 === null || num2 === null) result = 'Dữ liệu không hợp lệ';
            else result = subtract(num1, num2);
            break;
        case 'multiply':
            if (num1 === null || num2 === null) result = 'Dữ liệu không hợp lệ';
            else result = multiply(num1, num2);
            break;
        case 'divide':
            if (num1 === null || num2 === null) result = 'Dữ liệu không hợp lệ';
            else if (num2 === 0) result = 'Không chia được cho 0';
            else result = divide(num1, num2);
            break;
        case 'power':
            if (num1 === null || num2 === null) result = 'Dữ liệu không hợp lệ';
            else result = power(num1, num2);
            break;
        case 'sqrt':
            if (num1 === null || num2 === null) result = 'Dữ liệu không hợp lệ';
            else if (num2 === 0) result = 'Căn bậc 0 không hợp lệ';
            else result = sqrt(num1, num2);
            break;
        case 'factorial':
            if (num1 === null) result = 'Dữ liệu không hợp lệ';
            else result = factorial(num1);
            break;
    }
    document.getElementById('result').innerText = 'Kết quả: ' + result;
}
"use strict";
