"use strict";
function toNumber(val) {
    if (typeof val === 'number')
        return val;
    if (typeof val === 'string' && val.trim() !== '' && !isNaN(Number(val))) {
        return Number(val);
    }
    return null;
}
function culculate(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) {
        return 'Tham số không hợp lệ';
    }
    return numA + numB;
}
function minus(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) {
        return 'Tham số không hợp lệ';
    }
    return numA - numB;
}
function multiply(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) {
        return 'Tham số không hợp lệ';
    }
    return numA * numB;
}
function divide(a, b) {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) {
        return 'Tham số không hợp lệ';
    }
    return numA / numB;
}
culculate(10, 20); // 30
minus('10', '5'); // 5
multiply(5, '4'); // 20
divide('20', 4); // 5
