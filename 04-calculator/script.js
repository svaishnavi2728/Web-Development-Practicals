function calculate(op) {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  const resultEl = document.getElementById("result");

  if (isNaN(n1) || isNaN(n2)) {
    resultEl.textContent = "Result: Please enter both numbers";
    return;
  }

  let res;
  if (op === "+") res = n1 + n2;
  else if (op === "-") res = n1 - n2;
  else if (op === "*") res = n1 * n2;
  else if (op === "/") {
    if (n2 === 0) {
      resultEl.textContent = "Result: Cannot divide by zero";
      return;
    }
    res = n1 / n2;
  }

  resultEl.textContent = "Result: " + res;
}