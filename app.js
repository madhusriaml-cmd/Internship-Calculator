
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero!");
  }
  return a / b;
}

document.getElementById('operations').onclick = e => {
  const op = e.target.dataset.op;

  if (!op) return;

  const inputA = document.getElementById('a').value;
  const inputB = document.getElementById('b').value;
  const result = document.getElementById('result');

  if (inputA.trim() === '' || inputB.trim() === '') {
    result.textContent = 'Please enter both numbers!';
    return;
  }

  const a = Number(inputA);
  const b = Number(inputB);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    result.textContent = 'Please enter valid numbers!';
    return;
  }

  let answer;

  switch (op) {
    case '+':
      answer = add(a, b);
      break;

    case '-':
      answer = subtract(a, b);
      break;

    case '*':
      answer = multiply(a, b);
      break;

    case '/':
      if (b === 0) {
        result.textContent = 'Cannot divide by zero!';
        return;
      }
      answer = divide(a, b);
      break;

    default:
      result.textContent = 'Invalid operation!';
      return;
  }

  result.textContent = 'Result: ' + answer;
};
