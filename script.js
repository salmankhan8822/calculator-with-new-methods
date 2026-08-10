<<<<<<< HEAD
let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');


let string = "";
let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener("click", (e) => {
        if(e.target.innerHTML == '=') {
            string = eval(string);
            input.value = string;
        }

        else if(e.target.innerHTML == 'AC') {
            string = "";
            input.value = string;
        }
        else if(e.target.innerHTML == 'DEL') {
         string = string.substring(0, string.length-1);
         input.value = string;
        }
        else{
            string += e.target.innerHTML;
            input.value = string;
        }
    });
=======
const inputBox = document.getElementById("inputBox");
const buttons = document.querySelectorAll(".calc-btn");

let expression = "";

function updateDisplay() {
  inputBox.value = expression || "0";
}

function isOperator(value) {
  return ["+", "-", "*", "/", "%"].includes(value);
}

function calculateResult() {
  try {
    if (!expression) return;

    // Convert percentage into decimal
    let calculation = expression.replace(
      /(\d+(?:\.\d+)?)%/g,
      "($1/100)"
    );

    // Basic calculator expression evaluation
    const result = Function(
      `"use strict"; return (${calculation})`
    )();

    if (!Number.isFinite(result)) {
      throw new Error("Invalid calculation");
    }

    expression = String(
      Number.isInteger(result) ? result : result.toFixed(8)
    );

    updateDisplay();

  } catch (error) {
    inputBox.value = "Error";
    expression = "";
  }
}

buttons.forEach((button) => {

  button.addEventListener("click", () => {

    const value = button.dataset.value;

    // Clear calculator
    if (value === "AC") {
      expression = "";
      updateDisplay();
      return;
    }

    // Delete last character
    if (value === "DEL") {
      expression = expression.slice(0, -1);
      updateDisplay();
      return;
    }

    // Calculate result
    if (value === "=") {
      calculateResult();
      return;
    }

    // Prevent multiple operators
    if (isOperator(value)) {

      if (!expression) {
        if (value !== "-") return;
      }

      const lastCharacter = expression.slice(-1);

      if (isOperator(lastCharacter)) {
        expression = expression.slice(0, -1);
      }
    }

    // Prevent multiple decimal points
    if (value === ".") {

      const currentNumber = expression.split(/[+\-*/%]/).pop();

      if (currentNumber.includes(".")) {
        return;
      }
    }

    expression += value;

    updateDisplay();
  });

});

/* Keyboard support */
document.addEventListener("keydown", (event) => {

  const key = event.key;

  if (
    /[0-9+\-*/%.]/.test(key)
  ) {
    expression += key;
    updateDisplay();
  }

  if (key === "Enter" || key === "=") {
    calculateResult();
  }

  if (key === "Backspace") {
    expression = expression.slice(0, -1);
    updateDisplay();
  }

  if (key === "Escape") {
    expression = "";
    updateDisplay();
  }

>>>>>>> 8979ecc (add more functionalities)
});