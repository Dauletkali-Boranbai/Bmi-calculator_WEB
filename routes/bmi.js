const express = require('express');
const { parsePositiveNumber, calculateBmi, getCategory } = require('../utils/bmi');
const renderPage = require('../views/page');

const router = express.Router();

router.get('/', (req, res) => {
  res.send(renderPage());
});

router.post('/calculate-bmi', (req, res) => {
  const body = req.body || {};
  const weight = parsePositiveNumber(body.weight);
  const height = parsePositiveNumber(body.height);

  if (weight === null || height === null) {
    return res.status(400).send(renderPage({
      error: 'Weight and height must be numbers greater than 0.',
    }));
  }

  const bmi = calculateBmi(weight, height);

  // Extreme values (e.g. height 1e-200) can overflow to Infinity
  if (!Number.isFinite(bmi)) {
    return res.status(400).send(renderPage({
      error: 'These values are out of range. Please check them.',
    }));
  }

  res.send(renderPage({ weight, height, bmi, category: getCategory(bmi) }));
});

module.exports = router;
