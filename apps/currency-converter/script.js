const amount = document.getElementById("amount"),
  select = document.querySelectorAll(".select"),
  from = document.getElementById("from"),
  to = document.getElementById("to"),
  result = document.getElementById("rate"),
  convertBtn = document.getElementById("convert-icon"),
  calculateBtn = document.querySelector(".convert-btn");

// Free, key-less endpoint (exchangerate.host now requires an API key).
const RATES_URL = "https://open.er-api.com/v6/latest/USD";
// countryflagsapi.com is offline; flagcdn.com serves flags by ISO country code.
const flagUrl = (currency) => `https://flagcdn.com/w40/${currency.slice(0, 2).toLowerCase()}.png`;

let rates = null; // USD-based rates, loaded once

function setSelected(selectEl, currency) {
  selectEl.dataset.currency = currency;
  selectEl.querySelector(".current-code").textContent = currency;
  const img = selectEl.querySelector(".current-flag");
  img.style.visibility = "visible";
  img.src = flagUrl(currency);
  selectEl.querySelectorAll("li").forEach((li) => {
    li.classList.toggle("active", li.dataset.currency === currency);
  });
}

async function getRates() {
  calculateBtn.disabled = true;
  calculateBtn.textContent = "Loading rates...";
  try {
    const response = await fetch(RATES_URL);
    if (!response.ok) throw new Error(response.status);
    const data = await response.json();
    if (data.result !== "success") throw new Error(data["error-type"] || "API error");
    rates = data.rates;

    updateOptions(from, getList(rates));
    updateOptions(to, getList(rates));
    setSelected(from, "USD");
    setSelected(to, rates.PHP ? "PHP" : "EUR");
    calculateBtn.disabled = false;
    calculateBtn.textContent = "Convert";
    calculate();
  } catch (err) {
    console.error(err);
    result.textContent = "Couldn't load rates";
    calculateBtn.textContent = "Retry";
    calculateBtn.disabled = false;
  }
}
getRates();

function getList(rates) {
  return Object.keys(rates).map((item) => {
    const li = document.createElement("li");
    li.dataset.currency = item;
    li.innerHTML = `<img src="${flagUrl(item)}" alt="" loading="lazy" /><span>${item}</span>`;
    // Some currencies (e.g. XAF, XDR) have no single country flag.
    li.querySelector("img").addEventListener("error", (e) => {
      e.target.style.visibility = "hidden";
    });
    li.addEventListener("click", (e) => {
      e.stopPropagation();
      const selectEl = li.closest(".select");
      setSelected(selectEl, item);
      selectEl.classList.remove("active");
      calculate();
    });
    return li;
  });
}

function updateOptions(selectEl, options) {
  selectEl.querySelector("ul")?.remove();
  const ul = document.createElement("ul");
  options.forEach((option) => ul.appendChild(option));
  selectEl.appendChild(ul);
}

function calculate() {
  if (!rates) return getRates();
  const value = parseFloat(amount.value);
  const fromCurrency = from.dataset.currency;
  const toCurrency = to.dataset.currency;
  if (!fromCurrency || !toCurrency) return;

  const rate = rates[toCurrency] / rates[fromCurrency];
  document.getElementById("unit-rate").textContent = `1 ${fromCurrency} = ${rate.toFixed(4)} ${toCurrency}`;

  if (isNaN(value) || value <= 0) {
    result.textContent = `0 ${toCurrency}`;
    return;
  }
  const converted = value * rate;
  result.textContent = `${converted.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${toCurrency}`;
}

//toggle active class in select when clicked
select.forEach((item) => {
  item.addEventListener("click", () => {
    select.forEach((other) => other !== item && other.classList.remove("active"));
    item.classList.toggle("active");
  });
});

//remove active when clicked outside select
document.addEventListener("click", (e) => {
  if (!e.target.closest(".select")) {
    select.forEach((item) => item.classList.remove("active"));
  }
});

amount.addEventListener("input", function () {
  // keep only digits and a single dot
  this.value = this.value.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1");
  calculate();
});

calculateBtn.addEventListener("click", calculate);

//swap currencies on arrows click
convertBtn.addEventListener("click", () => {
  const fromSelected = from.dataset.currency;
  const toSelected = to.dataset.currency;
  if (!fromSelected || !toSelected) return;
  setSelected(from, toSelected);
  setSelected(to, fromSelected);
  calculate();
});
