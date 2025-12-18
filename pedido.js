const express = require('express');
const router = express.Router();
const Pedido = require('../models/Pedido');

router.post('/enviar', async (req, res) => {
  try {
    const { id_mesa, productos } = req.body;

    if (!id_mesa || !productos || productos.length === 0) {
      return res.status(400).json({ error: 'Datos incompletos' });
    }

    const idPedido = await Pedido.crearPedido(id_mesa, productos);

    res.json({
      ok: true,
      id_pedido: idPedido
    });

  } catch (error) {
    console.error('Error al enviar pedido:', error);
    res.status(500).json({ error: 'Error al guardar pedido' });
  }
});

module.exports = router;
