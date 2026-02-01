const express = require('express');
const router = express.Router();
const authController= require('../controllers/authController');
const preferencesController = require('../controllers/preferencesController');
const {authenticateToken} = require('../routes/authMiddleware');

router.post('/signup', authController.signup);
router.post('/login', authController.login);


router.get('/preferences', authenticateToken, preferencesController.getPreferences);
router.put('/preferences', authenticateToken, preferencesController.updatePreferences);

module.exports = router;