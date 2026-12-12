function renderPage({ weight = '', height = '', bmi, category, error } = {}) {

  const result = category
    ? `<div class="result ${category.className}">
         <p class="bmi-value">${(Math.floor(bmi * 10 + 1e-9) / 10).toFixed(1)}</p>
         <p>${category.name}</p>
       </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
    <h1>BMI Calculator</h1>
    <form id="bmi-form" action="/calculate-bmi" method="POST" novalidate>
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" placeholder="70" value="${weight}" required>

      <label for="height">Height (m)</label>
      <input type="number" id="height" name="height" step="any" placeholder="1.75" value="${height}" required>

      <button type="submit">Calculate</button>
    </form>
    <p id="error" class="error" role="alert">${error || ''}</p>
    ${result}
  </main>
  <script src="/validate.js"></script>
</body>
</html>`;
}

module.exports = renderPage;
