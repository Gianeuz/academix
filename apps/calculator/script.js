const btns = document.querySelectorAll(".btn");
const mainValEl = document.querySelector("#main-val");
const subValEl = document.querySelector("#sub-Val");

const OPERATORS = ["+", "-", "*", "/"];
const MAX_DIGITS = 12;

const calculator = {
  current: "0", // number being typed / shown on the main screen
  previous: null, // left operand (number)
  operator: null,
  justEvaluated: false,

  render() {
    mainValEl.value = this.current;
    if (this.previous !== null && this.operator) {
      subValEl.innerHTML = `${format(this.previous)}<span class="operator">${this.operator}</span>`;
    } else if (!this.justEvaluated) {
      subValEl.innerHTML = "";
    }
  },

  inputDigit(d) {
    if (this.justEvaluated || this.current === "Error") {
      this.current = "0";
      this.justEvaluated = false;
      subValEl.innerHTML = "";
    }
    if (this.current.replace(/[-.]/g, "").length >= MAX_DIGITS) return;
    this.current = this.current === "0" ? d : this.current + d;
    this.render();
  },

  inputDot() {
    if (this.justEvaluated || this.current === "Error") {
      this.current = "0";
      this.justEvaluated = false;
    }
    if (!this.current.includes(".")) this.current += ".";
    this.render();
  },

  inputOperator(op) {
    if (this.current === "Error") return;
    // Operator pressed twice in a row: just swap it.
    if (this.operator && this.current === "" ) {
      this.operator = op;
      return this.render();
    }
    const value = parseFloat(this.current);
    if (this.previous === null || this.justEvaluated) {
      this.previous = value;
    } else if (this.operator) {
      // Chain: 2 + 3 + ... evaluates 2 + 3 first.
      const result = compute(this.previous, value, this.operator);
      if (result === null) return this.showError();
      this.previous = result;
    }
    this.operator = op;
    this.current = "";
    this.justEvaluated = false;
    this.render();
  },

  evaluate() {
    if (this.previous === null || !this.operator || this.current === "") return;
    const a = this.previous;
    const b = parseFloat(this.current);
    const result = compute(a, b, this.operator);
    if (result === null) return this.showError();
    subValEl.innerHTML = `${format(a)}<span class="operator">${this.operator}</span>${format(b)}<span class="operator">=</span>`;
    this.current = format(result);
    this.previous = null;
    this.operator = null;
    this.justEvaluated = true;
    this.render();
  },

  backspace() {
    if (this.justEvaluated || this.current === "Error") return this.clear();
    if (this.current === "" && this.operator) {
      // Undo the operator and go back to editing the left operand.
      this.current = format(this.previous);
      this.previous = null;
      this.operator = null;
    } else {
      this.current = this.current.slice(0, -1);
      if (this.current === "" || this.current === "-") this.current = this.operator ? "" : "0";
    }
    this.render();
  },

  clear() {
    this.current = "0";
    this.previous = null;
    this.operator = null;
    this.justEvaluated = false;
    subValEl.innerHTML = "";
    this.render();
  },

  showError() {
    this.clear();
    this.current = "Error";
    this.render();
  },
};

function compute(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? null : a / b;
    default: return null;
  }
}

// Trim floating-point noise (0.1 + 0.2 -> 0.3) and keep results on screen.
function format(n) {
  if (!Number.isFinite(n)) return "Error";
  const clean = parseFloat(n.toPrecision(12));
  const str = String(clean);
  return str.replace(/[-.]/g, "").length > MAX_DIGITS ? clean.toExponential(6) : str;
}

function handleInput(val) {
  if (val === "AC") calculator.clear();
  else if (val === "⌫") calculator.backspace();
  else if (val === "=") calculator.evaluate();
  else if (OPERATORS.includes(val)) calculator.inputOperator(val);
  else if (val === ".") calculator.inputDot();
  else if (/^\d$/.test(val)) calculator.inputDigit(val);
}

btns.forEach((btn) => {
  btn.addEventListener("click", () => handleInput(btn.textContent.trim()));
});

document.addEventListener("keydown", (e) => {
  const map = { Enter: "=", "=": "=", Backspace: "⌫", Escape: "AC", Delete: "AC" };
  const val = map[e.key] || e.key;
  if (/^[\d.+\-*/=]$/.test(val) || ["AC", "⌫"].includes(val)) {
    e.preventDefault();
    handleInput(val);
  }
});

calculator.render();
