const db = require('../config/db');

/* ===== REPORTE DIARIO ===== */
exports.diario = (req, res) => {
  const fecha = req.query.fecha || new Date().toISOString().slice(0, 10);

  const sql = `
    SELECT 
      pr.tipo,
      pr.nombre,
      SUM(d.cantidad) AS cantidad,
      SUM(d.subtotal) AS total
    FROM pedido p
    JOIN detalle_pedido d ON p.id_pedido = d.id_pedido
    JOIN producto pr ON d.id_producto = pr.id_producto
    WHERE DATE(p.fecha) = ?
    GROUP BY pr.tipo, pr.nombre
    ORDER BY pr.tipo
  `;

  db.query(sql, [fecha], (err, rows) => {
    if (err) {
      console.error(err);
      return res.send('Error al obtener reporte');
    }

    let totalComidas = 0;
    let totalBebidas = 0;

    rows = rows.map(r => {
      r.total = Number(r.total);
      r.cantidad = Number(r.cantidad);

      if (r.tipo === 'PLATO') totalComidas += r.total;
      if (r.tipo === 'BEBIDA') totalBebidas += r.total;

      return r;
    });

    res.render('reportes/diario', {
      ventas: rows,
      fecha,
      totalComidas,
      totalBebidas,
      totalGeneral: totalComidas + totalBebidas,
      usuario: req.session.user
    });
  });
};

/* ===== REPORTE MENSUAL ===== */
exports.mensual = (req, res) => {
  const mes = req.query.mes || new Date().toISOString().slice(0, 7);

  const sql = `
    SELECT DATE(p.fecha) fecha, SUM(d.subtotal) total
    FROM pedido p
    JOIN detalle_pedido d ON p.id_pedido = d.id_pedido
    WHERE DATE_FORMAT(p.fecha,'%Y-%m') = ?
    GROUP BY DATE(p.fecha)
  `;

  db.query(sql, [mes], (err, rows) => {
    res.render('reportes/mensual', {
      ventas: rows,
      mes,
      usuario: req.session.user
    });
  });
};

/* ===== SOLO COMIDAS ===== */
exports.comida = (req, res) => {
  const sql = `
    SELECT pr.nombre, SUM(d.cantidad) cantidad, SUM(d.subtotal) total
    FROM detalle_pedido d
    JOIN producto pr ON d.id_producto = pr.id_producto
    WHERE pr.tipo = 'PLATO'
    GROUP BY pr.id_producto
  `;

  db.query(sql, (e, r) => {
    res.render('reportes/comida', {
      datos: r,
      usuario: req.session.user
    });
  });
};

/* ===== SOLO BEBIDAS ===== */
exports.bebidas = (req, res) => {
  const sql = `
    SELECT pr.nombre, SUM(d.cantidad) cantidad, SUM(d.subtotal) total
    FROM detalle_pedido d
    JOIN producto pr ON d.id_producto = pr.id_producto
    WHERE pr.tipo = 'BEBIDA'
    GROUP BY pr.id_producto
  `;

  db.query(sql, (e, r) => {
    res.render('reportes/bebidas', {
      datos: r,
      usuario: req.session.user
    });
  });
};

/* ===== REPORTE GENERAL ===== */
exports.general = (req, res) => {
  const sql = `
    SELECT DATE(p.fecha) fecha, COUNT(*) pedidos, SUM(d.subtotal) total
    FROM pedido p
    JOIN detalle_pedido d ON p.id_pedido = d.id_pedido
    GROUP BY DATE(p.fecha)
  `;

  db.query(sql, (e, r) => {
    res.render('reportes/general', {
      datos: r,
      usuario: req.session.user
    });
  });
};
