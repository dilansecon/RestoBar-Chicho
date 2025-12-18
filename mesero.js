const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');

router.get('/menu', auth.soloMesero, (req, res) => {
  res.render('mesero/menu', { usuario: req.session.user });
});

module.exports = router;
