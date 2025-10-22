const express = require('express');
const router = express.Router();

const generalController = require('../controllers/generalController');
const authenticateToken = require('../middleware/authenticateToken')

router.get('/getcountries', authenticateToken, generalController.getCountries);
router.get('/getcountriesnames', authenticateToken, generalController.getCountriesNames);
router.get('/get-data-backup', generalController.getDataBackup);
router.post('/restore-backup', generalController.restoreDataBackup);
router.get('/getblockslist', authenticateToken, generalController.getBlockslist);
router.get('/getallemployees', generalController.getAllEmployees)

module.exports = router;