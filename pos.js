const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');
const posController = require('../controllers/posController');

router.get('/', auth.soloMesero, posController.pos);

module.exports = router;
