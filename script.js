function multiply(a, b = 1) {
  return a * b;
}

function showResult() {
  const num1 = parseFloat(document.getElementById('num1').value);
  let num2 = document.getElementById('num2').value;
  num2 = num2 === "" ? undefined : parseFloat(num2);

  if (isNaN(num1)) {
    document.getElementById('result').textContent = "Please enter the first number.";
    return;
  }
  const result = multiply(num1, num2);
  document.getElementById('result').textContent = `Result: ${result}`;
}
