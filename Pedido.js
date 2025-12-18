const db = require('../config/db');

exports.crearPedido = (id_mesa, productos) => {
  return new Promise((resolve, reject) => {
    db.query(
      'INSERT INTO pedido (id_mesa, estado) VALUES (?, "ABIERTO")',
      [id_mesa],
      (err, result) => {
        if (err) return reject(err);

        const idPedido = result.insertId;

        const valores = productos.map(p => [
          idPedido,
          p.id_producto,
          p.cantidad,
          p.precio,
          p.cantidad * p.precio
        ]);

        db.query(
          `INSERT INTO detalle_pedido 
           (id_pedido, id_producto, cantidad, precio_unitario, subtotal)
           VALUES ?`,
          [valores],
          (err2) => {
            if (err2) return reject(err2);
            resolve(idPedido);
          }
        );
      }
    );
  });
};
