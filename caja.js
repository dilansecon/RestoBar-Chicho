const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');
const caja = require('../controllers/cajaController');

router.get('/mesas', auth.soloMesero, caja.mesasAbiertas);
router.get('/mesa/:id', auth.soloMesero, caja.detalleMesa);
router.post('/cobrar', auth.soloMesero, caja.cobrar);

router.get('/cierre', auth.soloAdmin, caja.cierreCaja);
router.post('/cerrar', auth.soloAdmin, caja.cerrarCaja);



module.exports = router;


