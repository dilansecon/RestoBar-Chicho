const db = require('../config/db');

/* 1️⃣ MESAS CON PEDIDOS ABIERTOS */
exports.mesasAbiertas = (req, res) => {
  const sql = `
    SELECT DISTINCT m.id_mesa, m.numero_mesa
    FROM pedido p
    JOIN mesa m ON p.id_mesa = m.id_mesa
    WHERE p.estado = 'ABIERTO'
  `;

  db.query(sql, (err, mesas) => {
    if (err) {
      console.error(err);
      return res.send('Error DB');
    }

    res.render('caja/mesas', {
      mesas,
      usuario: req.session.user
    });
  });
};

/* 2️⃣ DETALLE DE UNA MESA */
exports.detalleMesa = (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT 
      p.id_pedido,
      pr.nombre,
      d.cantidad,
      d.precio_unitario,
      d.subtotal
    FROM pedido p
    JOIN detalle_pedido d ON p.id_pedido = d.id_pedido
    JOIN producto pr ON d.id_producto = pr.id_producto
    WHERE p.id_mesa = ?
      AND p.estado = 'ABIERTO'
  `;

  db.query(sql, [id], (err, rows) => {
    if (err) {
      console.error(err);
      return res.send('Error DB');
    }

    const total = rows.reduce((sum, r) => sum + Number(r.subtotal), 0);

    res.render('caja/detalle', {
      pedido: rows,
      total,
      id_mesa: id,
      usuario: req.session.user
    });
  });
};

/* 📊 CIERRE DE CAJA */
exports.cierreCaja = (req, res) => {

  // 🔹 Resumen general
  const resumenSql = `
    SELECT 
      COUNT(*) ventas,
      SUM(total) total
    FROM venta
    WHERE DATE(fecha) = CURDATE()
  `;

  // 🔹 Por método de pago
  const pagosSql = `
    SELECT metodo_pago, SUM(total) total
    FROM venta
    WHERE DATE(fecha) = CURDATE()
    GROUP BY metodo_pago
  `;

  // 🔹 Productos vendidos
  const productosSql = `
    SELECT 
      dv.nombre_producto,
      SUM(dv.cantidad) cantidad,
      SUM(dv.subtotal) total
    FROM detalle_venta dv
    JOIN venta v ON dv.id_venta = v.id_venta
    WHERE DATE(v.fecha) = CURDATE()
    GROUP BY dv.nombre_producto
    ORDER BY total DESC
  `;

  // 🔹 Ventas del día
  const ventasSql = `
    SELECT 
      v.id_venta,
      p.id_mesa,
      v.metodo_pago,
      v.total,
      TIME(v.fecha) hora
    FROM venta v
    JOIN pedido p ON v.id_pedido = p.id_pedido
    WHERE DATE(v.fecha) = CURDATE()
    ORDER BY v.fecha DESC
  `;

  db.query(resumenSql, (e1, resumen) => {
    db.query(pagosSql, (e2, pagos) => {
      db.query(productosSql, (e3, productos) => {
        db.query(ventasSql, (e4, ventas) => {

          res.render('caja/cierre', {
            resumen: resumen[0],
            pagos,
            productos,
            ventas,
            usuario: req.session.user
          });

        });
      });
    });
  });
};

resumen.total = Number(resumen.total || 0);
resumen.ventas = Number(resumen.ventas || 0);
/* 🔒 CERRAR CAJA */
exports.cerrarCaja = (req, res) => {
  // luego aquí puedes guardar historial
  res.redirect('/admin');
};


/* 3️⃣ COBRAR */
exports.cobrar = (req, res) => {
  const { id_mesa, metodo_pago } = req.body;

  // 1️⃣ Obtener pedido abierto
  const pedidoSql = `
    SELECT id_pedido
    FROM pedido
    WHERE id_mesa = ?
      AND estado = 'ABIERTO'
    LIMIT 1
  `;

  db.query(pedidoSql, [id_mesa], (err, pedidos) => {
    if (err) {
      console.error(err);
      return res.send('Error DB');
    }

    if (!pedidos.length) {
      return res.redirect('/caja/mesas');
    }

    const id_pedido = pedidos[0].id_pedido;

    // 2️⃣ Crear venta
    const ventaSql = `
      INSERT INTO venta (id_pedido, total, metodo_pago)
      SELECT ?, SUM(subtotal), ?
      FROM detalle_pedido
      WHERE id_pedido = ?
    `;

    db.query(ventaSql, [id_pedido, metodo_pago, id_pedido], (err, result) => {
      if (err) {
        console.error(err);
        return res.send('Error al crear venta');
      }

      const id_venta = result.insertId;

      // 3️⃣ Pasar detalle a detalle_venta
      const detalleVentaSql = `
        INSERT INTO detalle_venta
        (id_venta, nombre_producto, cantidad, precio_unitario, subtotal)
        SELECT 
          ?,
          pr.nombre,
          d.cantidad,
          d.precio_unitario,
          d.subtotal
        FROM detalle_pedido d
        JOIN producto pr ON d.id_producto = pr.id_producto
        WHERE d.id_pedido = ?
      `;

      db.query(detalleVentaSql, [id_venta, id_pedido], err => {
        if (err) {
          console.error(err);
          return res.send('Error detalle venta');
        }

        // 4️⃣ Cerrar pedido
        db.query(
          `UPDATE pedido SET estado = 'CERRADO' WHERE id_pedido = ?`,
          [id_pedido],
          err => {
            if (err) console.error(err);
            res.redirect('/caja/mesas');
          }
        );
      });
    });
  });
};
