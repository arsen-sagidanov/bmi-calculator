const express = require('express');
const router = express.Router();

const { showForm,calculateBMI } = require('../controllers/bmiController');

router.get('/',showForm);
router.post('/calculate-bmi',calculateBMI);

module.exports = router;

