function parsePositiveNumber(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }
  const number = Number(value); // "12abc" becomes NaN
  return Number.isFinite(number) && number > 0 ? number : null;
}

function calculateBmi(weight, height) {
  return weight / (height * height);
}

function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Underweight', className: 'underweight' };
  if (bmi < 25) return { name: 'Normal weight', className: 'normal' };
  if (bmi < 30) return { name: 'Overweight', className: 'overweight' };
  return { name: 'Obese', className: 'obese' };
}

module.exports = { parsePositiveNumber, calculateBmi, getCategory };
