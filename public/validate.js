const form = document.getElementById('bmi-form');
const errorBox = document.getElementById('error');

form.addEventListener('submit', (event) => {
  const weight = Number(form.weight.value);
  const height = Number(form.height.value);

  if (!(weight > 0) || !(height > 0)) {
    event.preventDefault();
    errorBox.textContent = 'Please enter positive numbers for weight and height.';
    const oldResult = document.querySelector('.result');
    if (oldResult) oldResult.remove();
  }
});
