const express = require('express');
const { getAlerts } = require('../controllers/dashboardController');
const auth = require('../middleware/auth');

const router = express.Router();
router.get('/', auth(['doctor', 'patient']), getAlerts);

module.exports = router;
