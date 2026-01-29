const express = require('express');
const router = express.Router();
const {
    getMonthlyData,
    getWeeklyData,
    getYearlyData,
    getSummaryData,
} = require('../controllers/dashboardController');

// Routes
router.get('/monthly', getMonthlyData);
router.get('/weekly', getWeeklyData);
router.get('/yearly', getYearlyData);
router.get('/summary', getSummaryData);

module.exports = router;
