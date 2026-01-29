const express = require('express');
const router = express.Router();
const {
    getAllAccounts,
    transferBetweenAccounts,
} = require('../controllers/accountController');

router.get('/', getAllAccounts);
router.post('/transfer', transferBetweenAccounts);

module.exports = router;
