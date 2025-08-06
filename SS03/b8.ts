function toNumber(val: number | string): number | null {
  if (typeof val === 'number') return val;
  if (typeof val === 'string' && val.trim() !== '' && !isNaN(Number(val))) {
    return Number(val);
  }
  return null;
}

function culculate(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return 'Tham số không hợp lệ';
  }
  return numA + numB;
}

function minus(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return 'Tham số không hợp lệ';
  }
  return numA - numB;
}

function multiply(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return 'Tham số không hợp lệ';
  }
  return numA * numB;
}

function divide(a: number | string, b: number | string): number | string {
  const numA = toNumber(a);
  const numB = toNumber(b);
  if (numA === null || numB === null) {
    return 'Tham số không hợp lệ';
  }
  return numA / numB;
}
console.log(culculate(10, 20)); // 30
console.log(minus('10', '5')); // 5
console.log(multiply(5, '4')); // 20
console.log(divide('20', 4)); // 5

