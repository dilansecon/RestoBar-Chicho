const express = require('express');
const router = express.Router();
const Producto = require('../models/Producto');
const pedidoController = require('../controllers/pedidoController');

router.post('/pedidos/enviar', pedidoController.enviarPedido);

router.get('/platos/:id', async (req, res) => {
  try {
    const data = await Producto.listarPorSeccion(req.params.id);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/bebidas/:id', async (req, res) => {
  try {
    const data = await Producto.listarPorCategoria(req.params.id);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
