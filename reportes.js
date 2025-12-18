const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');
const reporte = require('../controllers/reporteController'); //  singular

router.get('/', auth.soloAdmin, (req, res) => {
  res.render('reportes', {
    usuario: req.session.user
  });
});

router.get('/diario', auth.soloAdmin, reporte.diario);   //  aquí
router.get('/mensual', auth.soloAdmin, reporte.mensual); //  aquí

module.exports = router;
