const db = require('../config/db');

exports.enviarPedido = async (req, res) => {
  const { id_mesa, productos } = req.body;
  printer.imprimirCocina({
    mesa,
    items: productos
  });

  printer.imprimirBar({
    mesa,
    items: productos
  });

  res.json({ ok: true });

  if (!id_mesa || !productos || productos.length === 0) {
    return res.json({ ok: false, error: 'Datos incompletos' });
  }

  try {
    exports.crearPedido = (req, res) => {
  const { id_mesa } = req.body;

  // 1️⃣ Verificar si la mesa ya tiene pedido abierto
  const checkSql = `
    SELECT id_pedido
    FROM pedido
    WHERE id_mesa = ?
      AND estado = 'ABIERTO'
    LIMIT 1
  `;

  db.query(checkSql, [id_mesa], (err, rows) => {
    if (err) return res.send('Error DB');

    // 🚫 SI YA EXISTE → BLOQUEAR
    if (rows.length > 0) {
      return res.render('pedidos/error', {
        mensaje: '⚠️ Esta mesa ya tiene un pedido activo. Debe cobrarse primero.',
        usuario: req.session.user
      });
    }

    // 2️⃣ Crear pedido (solo si NO hay pedido abierto)
    const insertSql = `
      INSERT INTO pedido (id_mesa, estado, fecha)
      VALUES (?, 'ABIERTO', NOW())
    `;

    db.query(insertSql, [id_mesa], (err, result) => {
      if (err) return res.send('Error al crear pedido');

      res.redirect(`/pedidos/${result.insertId}`);
    });
  });
};

    // 2️⃣ Preparar detalle_pedido
    const detalles = productos.map(p => [
      id_pedido,
      p.id_producto,
      p.cantidad,
      p.precio,
      p.cantidad * p.precio
    ]);

    // 3️⃣ Insertar detalles
    await db.promise().query(
      `INSERT INTO detalle_pedido
      (id_pedido, id_producto, cantidad, precio_unitario, subtotal)
      VALUES ?`,
      [detalles]
    );

    res.json({ ok: true, id_pedido });

  } catch (error) {
    console.error('Error al enviar pedido:', error);
    res.status(500).json({ ok: false, error: error.message });
  }
  
};


