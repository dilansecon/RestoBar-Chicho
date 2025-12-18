const db = require('../config/db');

exports.ventasDelDia = () => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT 
        v.id_venta,
        v.fecha,
        m.numero_mesa,
        v.total,
        v.metodo_pago
      FROM venta v
      JOIN pedido p ON v.id_pedido = p.id_pedido
      JOIN mesa m ON p.id_mesa = m.id_mesa
      WHERE DATE(v.fecha) = CURDATE()
    `;

    db.query(sql, (err, rows) => {
      if(err) reject(err);
      else resolve(rows);
    });
  });
};
