const express = require('express');
const router = express.Router();
const passport = require('../config/passport');
const sessionController = require('../controllers/sessionController');

router.post('/register', sessionController.register);
router.post('/login', sessionController.login);
router.get('/current', passport.authenticate('current', { session: false }), sessionController.current);

module.exports = router;
