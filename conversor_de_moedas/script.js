const exchangeRates = {
  USD: { BRL: 5.6, EUR: 0.9, JPY: 143.5, USD: 1 },
  EUR: { BRL: 6.2, USD: 1.11, JPY: 159.0, EUR: 1 },
  BRL: { USD: 0.18, EUR: 0.16, JPY: 25.6, BRL: 1 },
  JPY: { USD: 0.007, EUR: 0.0063, BRL: 0.039, JPY: 1 },
};

function convertCurrency() {
  const amount = parseFloat(document.getElementById('amount').value);
  const fromCurrency = document.getElementById('from-currency').value;
  const toCurrency = document.getElementById('to-currency').value;
  const resultElement = document.getElementById('result');

  if (isNaN(amount) || amount <= 0) {
    resultElement.textContent =
      'Por favor, insira um valor válido maior que zero.';
    return;
  }

  if (
    !exchangeRates[fromCurrency] ||
    !exchangeRates[fromCurrency][toCurrency]
  ) {
    resultElement.textContent = 'Erro: Moeda não suportada.';
    return;
  }

  const rate = exchangeRates[fromCurrency][toCurrency];
  const convertedAmount = (amount * rate).toFixed(2);
  resultElement.textContent = `${amount.toFixed(
    2,
  )} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
}
